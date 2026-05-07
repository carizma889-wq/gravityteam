import React from 'react'

function Footer() {
  return (
    <div className='footer'>
<div className="content">
    <div className='left'>
        <div className='box'>
        <h1>Gravity Team</h1>
        <ul>
            <li>About Us</li>
            <li>Work with Us</li>
        </ul>
        </div>
        {/*  */}
        <div>
            <div className="icon"><img src={'/img/logo.png'} alt="" /></div>
        </div>
    </div>
    {/*  */}
    <div className="others">
        <p>Terms of Use & Privacy Policy</p>
        <p>©2022 Gravity Team. All Rights Reserved</p>
    </div>
</div>
    </div>
  )
}

export default Footer