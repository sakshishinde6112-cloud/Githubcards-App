import React from 'react'
import './Card.css'

function Card({profile}) {
  return (
    <div  className='container'>
       
        <img src={profile.avatar_url} alt="" />
        <h3>{profile.login}</h3>
        <a href={profile.html_url}>View details</a>
     
    </div>
  )
}

export default Card