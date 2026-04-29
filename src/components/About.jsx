import { AboutList } from "../assets/assets"
import { useState } from "react"
function About() {
    const [active,setActive]=useState(AboutList[1].id)
  return (
    <section className="About">
        <h1 >About Gravity Team</h1>
        <p className="details" >At Gravity Team, we are on the mission to balance the supply and demand across crypto markets worldwide. We are a crypto native market maker founded by traders, developers, and innovators who are strong believers and supporters of the future of decentralization and digital assets.</p>
        <ul >
            {AboutList.map((data)=>{
    return <li key={data.id}>
        <div onClick={()=>{handleClicked(data.id)}} className={data.id===active?'active':''}>
            <p >{data.title}</p>
            <p >{data.details}</p>
        </div>
    </li>
})}
        </ul>
    </section>
  )
  function handleClicked(id){
    setActive(id)
  }
}

export default About