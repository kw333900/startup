import React from 'react';
import { useNavigate } from 'react-router-dom';
import './groups.css';

function sortedRatings(list) {
  return [...list].sort((a, b) => b.rating - a.rating);
}

export function Groups({ onUnauthorized }) {
  const navigate = useNavigate();
  const [groups, setGroups] = React.useState([]);
  const [selectedGroup, setSelectedGroup] = React.useState(null);
  const [groupDetail, setGroupDetail] = React.useState(null);
  const [selectedMember, setSelectedMember] = React.useState(null);
  const [memberDetail, setMemberDetail] = React.useState(null);
  const [notifications, setNotifications] = React.useState([]);
  const [connectionStatus, setConnectionStatus] = React.useState('Connecting to live group activity...');
  const [joinName, setJoinName] = React.useState('');
  const [joinMessage, setJoinMessage] = React.useState('');
  const [createName, setCreateName] = React.useState('');
  const [createMessage, setCreateMessage] = React.useState('');
  const [message, setMessage] = React.useState('');

  function handleUnauthorized() {
    onUnauthorized();
    navigate('/');
  }

  async function apiGet(path) {
    try {
      const response = await fetch(path);
      if (response.status === 401) {
        handleUnauthorized();
        return null;
      }
      if (!response.ok) {
        setMessage('Could not load that.');
        return null;
      }
      setMessage('');
      return await response.json();
    } catch {
      setMessage('Could not reach the server.');
      return null;
    }
  }

  async function loadGroups() {
    const data = await apiGet('/api/groups');
    if (data) setGroups(data);
  }

  React.useEffect(() => {
    loadGroups();
  }, []);

  React.useEffect(() => {
    if (!selectedGroup) return;
    (async () => {
      const data = await apiGet(`/api/groups/${encodeURIComponent(selectedGroup)}`);
      if (data) setGroupDetail(data);
    })();
  }, [selectedGroup]);

  React.useEffect(() => {
    if (!selectedGroup || !selectedMember) return;
    (async () => {
      const data = await apiGet(
        `/api/groups/${encodeURIComponent(selectedGroup)}/members/${encodeURIComponent(selectedMember)}`
      );
      if (data) setMemberDetail(data);
    })();
  }, [selectedMember]);

  React.useEffect(() => {
    let stopped = false;
    let reconnectTimer;
    let webSocket;

    function connect() {
      const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      webSocket = new WebSocket(`${protocol}//${window.location.host}/ws`);

      webSocket.addEventListener('open', () => {
        setConnectionStatus('Live group activity connected');
      });

      webSocket.addEventListener('message', (event) => {
        try {
          const data = JSON.parse(event.data);
          if (data.type === 'groupUpdated') {
            loadGroups();
            return;
          }
          if (data.type !== 'ratingAdded') return;
          const groupText = data.groups.join(', ');
          const text = `${data.member} rated "${data.name}" ${data.rating}/10 in ${groupText}`;
          setNotifications((previous) => [
            { id: `${Date.now()}-${Math.random()}`, text },
            ...previous,
          ].slice(0, 5));
        } catch {
          setConnectionStatus('Received an unreadable group activity message');
        }
      });

      webSocket.addEventListener('close', () => {
        if (stopped) return;
        setConnectionStatus('Reconnecting to live group activity...');
        reconnectTimer = window.setTimeout(connect, 3000);
      });

      webSocket.addEventListener('error', () => webSocket.close());
    }

    connect();
    return () => {
      stopped = true;
      window.clearTimeout(reconnectTimer);
      webSocket?.close();
    };
  }, []);

  function openGroup(name) {
    setGroupDetail(null);
    setSelectedGroup(name);
  }

  function closeGroup() {
    setSelectedMember(null);
    setMemberDetail(null);
    setSelectedGroup(null);
    setGroupDetail(null);
  }

  function openMember(id) {
    setMemberDetail(null);
    setSelectedMember(id);
  }

  function closeMember() {
    setSelectedMember(null);
    setMemberDetail(null);
  }

  async function handleJoin(event) {
    event.preventDefault();
    const wanted = joinName.trim();
    try {
      const response = await fetch('/api/groups/join', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: wanted }),
      });
      if (response.status === 401) {
        handleUnauthorized();
        return;
      }
      if (response.ok) {
        const data = await response.json();
        setJoinMessage(`You joined ${data.name}!`);
        setJoinName('');
        loadGroups();
      } else if (response.status === 404) {
        setJoinMessage(`No group named "${wanted}" was found.`);
      } else if (response.status === 409) {
        setJoinMessage(`You're already in "${wanted}".`);
      } else {
        setJoinMessage('Could not join that group.');
      }
    } catch {
      setJoinMessage('Could not reach the server.');
    }
  }

  async function handleCreateGroup(event) {
    event.preventDefault();
    const wanted = createName.trim();
    try {
      const response = await fetch('/api/groups', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: wanted }),
      });
      if (response.status === 401) {
        handleUnauthorized();
        return;
      }
      if (response.status === 409) {
        setCreateMessage(`A group named "${wanted}" already exists.`);
        return;
      }
      if (response.status === 400) {
        setCreateMessage('Enter a group name with 1 to 40 characters.');
        return;
      }
      if (!response.ok) {
        setCreateMessage('Could not create that group.');
        return;
      }

      const data = await response.json();
      setCreateMessage(`Created ${data.name}. You are now a member.`);
      setCreateName('');
      await loadGroups();
    } catch {
      setCreateMessage('Could not reach the server.');
    }
  }

  let content;

  if (selectedGroup && selectedMember) {
    if (!memberDetail) {
      content = <p>Loading...</p>;
    } else {
      const ratings = sortedRatings(memberDetail.ratings);
      content = (
        <>
          <button type="button" className="btn btn-secondary mb-3" onClick={closeMember}>
            &larr; Back to {selectedGroup}
          </button>
          <h2>{memberDetail.isYou ? 'Your ratings' : `${memberDetail.name}'s ratings`}</h2>
          <div className="row">
            <div className="col-md-8">
              <table className="table table-striped">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Name</th>
                    <th>Rating</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {ratings.length === 0 ? (
                    <tr>
                      <td colSpan="4">No ratings yet</td>
                    </tr>
                  ) : (
                    ratings.map((r, i) => (
                      <tr key={r.id}>
                        <td>{i + 1}</td>
                        <td>{r.name}</td>
                        <td>{r.rating}</td>
                        <td>{r.date}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            <div className="col-md-4">
              <div className="border rounded p-3">
                <h3 className="h5">MyRating Criteria:</h3>
                <p style={{ whiteSpace: 'pre-wrap' }}>
                  {memberDetail.criteria || 'No criteria written yet.'}
                </p>
              </div>
            </div>
          </div>
        </>
      );
    }
  } else if (selectedGroup) {
    if (!groupDetail) {
      content = <p>Loading...</p>;
    } else {
      content = (
        <>
          <button type="button" className="btn btn-secondary mb-3" onClick={closeGroup}>
            &larr; Back to groups
          </button>
          <h2>{groupDetail.name}</h2>
          <table className="table table-striped">
            <thead>
              <tr>
                <th>Member</th>
              </tr>
            </thead>
            <tbody>
              {groupDetail.members.map((m) => (
                <tr key={m.id}>
                  <td>
                    <button type="button" className="btn btn-link p-0" onClick={() => openMember(m.id)}>
                      {m.name}
                    </button>
                    {m.isYou && ' (you)'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      );
    }
  } else {
    content = (
      <>
        <table className="table table-striped">
          <thead>
            <tr>
              <th>Group</th>
              <th># of Members</th>
            </tr>
          </thead>
          <tbody>
            {groups.length === 0 ? (
              <tr>
                <td colSpan="2">You haven't joined any groups yet</td>
              </tr>
            ) : (
              groups.map((g) => (
                <tr key={g.name}>
                  <td>
                    <button type="button" className="btn btn-link p-0" onClick={() => openGroup(g.name)}>
                      {g.name}
                    </button>
                  </td>
                  <td>{g.memberCount}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        <form onSubmit={handleJoin} className="input-group mb-2">
          <input
            className="form-control"
            type="text"
            placeholder="group name to join (try MovieBuffs)"
            value={joinName}
            onChange={(e) => setJoinName(e.target.value)}
            required
          />
          <button type="submit" className="btn btn-primary">
            Join
          </button>
        </form>
        {joinMessage && <p>{joinMessage}</p>}

        <form onSubmit={handleCreateGroup} className="input-group mt-3 mb-2">
          <input
            className="form-control"
            type="text"
            placeholder="create a new group"
            value={createName}
            onChange={(e) => setCreateName(e.target.value)}
            maxLength={40}
            required
          />
          <button type="submit" className="btn btn-primary">
            Create group
          </button>
        </form>
        {createMessage && <p>{createMessage}</p>}
      </>
    );
  }

  return (
    <main>
      <ul className="notification">
        {notifications.length === 0 ? (
          <li className="player-name">{connectionStatus}; waiting for a group member to add a rating</li>
        ) : (
          notifications.map((n) => (
            <li key={n.id} className="player-name">
              {n.text}
            </li>
          ))
        )}
      </ul>

      {message && <p>{message}</p>}

      {content}
    </main>
  );
}
