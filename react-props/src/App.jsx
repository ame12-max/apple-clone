import React, { Component } from 'react'
import Card from './components/Card'
import {userData} from './components/userData'
import StateExample from './components/StateExample';
import UseStateExample from './components/useStateExample'; 

export default class App extends Component {
  render() {
    return (
      <>
       {userData.map(({name, age, group, title}, index) => {
       
          return (
            <Card 
              key={index}
              name={name}
              age={age}
              group={group}
              title={title}
            />
          );
        })} 
        {/* <StateExample/> */}
   {/*      <UseStateExample/> */}
            </>
          );
        }
      }