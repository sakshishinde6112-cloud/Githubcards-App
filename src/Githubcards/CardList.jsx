import React, { useState } from 'react'
import Card from './Card'
import { useRef } from 'react'
import testdata from './testdata.json'

function CardList(){
let name=useRef()
let [users,setusers]=useState(testdata)

function search(){
  let uname=name.current.value;
  let filtered=testdata.filter((value)=>{
    return value.login.includes(uname);
  })
  console.log(filtered);
  setusers(filtered);
  
}

return(
  <>
    <h1>Github Cards</h1>
    <input type="text" ref={name} placeholder='Enter Username To Search...' />
    <button onClick={search}>Search</button>

    <div>
      {
      users.map((value,index)=>{
        return(
          <Card profile={value} key={index}/>
        )
      })
      }
    </div>
  </>
)
}
export default CardList