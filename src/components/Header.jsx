import logo from '/img/logo.png'
import imgButton from '/img/button_before.png'
import { ListUl } from '../assets/assets'
function Header() {
    
    const show=ListUl.map((data)=>{
        return <li key={data.id}>{data.li}</li>
    })
  return (
    <section className='header'>
        <div className="logo"><img src={logo}  alt="" /></div>
        <ul >
            {show}
        </ul>
        <div>
            <img src={imgButton} alt="" />
            <button >Get In Touch</button>
        </div>
    </section>
  )
}

export default Header