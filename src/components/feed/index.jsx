import { useEffect, useState } from 'react';
import './feed.css';

function getInitials(name) {
  const words = name.trim().split(/\s+/);
  return words.slice(0, 2).map((word) => word[0]).join(' ');
}

function Feed() {
	const [users, setUsers] = useState([]);
	const [hasError, setHasError] = useState(false);

	useEffect(() => {
	fetch('https://jsonplaceholder.typicode.com/users')
		.then((response) => {
		if (!response.ok) throw new Error(`HTTP ${response.status}`);
			return response.json();
		})
		.then((json) => setUsers(json))
		.catch((error) => {
		console.error('Loading users failed', error);
		setHasError(true);
		});
	}, []);


return (
    <div className="feedContainer">
      <p>Feed</p>
	  {hasError && <p role="alert">Could not load users. Please try again later.</p>}
      <div className="userCardsParent">
        {users.map((user) => (
          <div className="userCardsContainer" key={user.id}>
            <div className="profilePicContainer">
              <div className="outerProfileContainer">
                <span>{getInitials(user.name)}</span>
              </div>
            </div>
            <div>{user.name}</div>
            <div>{user.email}</div>
            <div>{user.address.city}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Feed;