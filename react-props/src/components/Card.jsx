import  { Component } from 'react'

import  './Card-css.css'

export default class Card extends Component {
  render() {
    let {name,age,group,title} = this.props

    return (
    <div className='container'>
          <h1>{title}</h1>
          <p>my name is {name}</p>
          <p>my name age {age}</p>
          <p>my name group {group}</p>
    </div>
    )
  }
}
