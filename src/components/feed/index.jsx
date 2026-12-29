import React, { Component } from 'react';
import './feed.css';

function getInitials(name) {
  const words = name.trim().split(/\s+/);
  return words.slice(0, 2).map((word) => word[0]).join(' ');
}

class Feed extends Component {
  state = {
  	'userCardsArray': []
  }
  componentDidMount() {
  	fetch('https://jsonplaceholder.typicode.com/users')
	  .then(response => response.json())
	  .then(json => this.handleResponse(json))
  }
  handleResponse(json){
  	let userCardsArray = [];
  	for(var i in json){
  		userCardsArray.push(
  			<div className="userCardsContainer" key={`userCardItem${i}`}>
  				<div className="profilePicContainer">
  					<div className="outerProfileContainer">
  						<span>
  						{getInitials(json[i].name)}
  						</span>
  					</div>
  				</div>
  				<div>
  				{json[i].name}
  				</div>
  				<div>
  				{json[i].email}
  				</div>
  				<div>
  				{json[i].address.city}
  				</div>
  			</div>
  		);
  	}
  	this.setState({ userCardsArray });
  }
  render() {
    return (
      <div className="feedContainer">
        <p>Feed</p>
        <div className="userCardsParent">
        {this.state.userCardsArray}
        </div>
      </div>
    );
  }
}

export default Feed;