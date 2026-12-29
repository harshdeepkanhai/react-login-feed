import { useEffect, useState } from 'react';
import './feed.css';
import { getInitials } from './getInitials';

type User = {
  id: number;
  name: string;
  email: string;
  address: { city: string };
};


function Feed() {
	const [users, setUsers] = useState<User[]>([]);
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