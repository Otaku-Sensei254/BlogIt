import React from 'react'
import './Styles/Menu.css'
const Menu = () => {

    const Posts = [
        {
          id:1,
          title:"Lorem ipsum dolor sit amet consectetur adipisicing elit.",
          desc:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati fuga ullam quia perspiciatis veritatis illo, harum eum ea blanditiis, doloribus, rerum eaque numquam sed dolore ad eius! Incidunt, nihil optio",
          img:"https://th.bing.com/th/id/OIP.PyJbDNG38QBr9AXCxTRJgQHaEK?rs=1&pid=ImgDetMain"
        },
        {
          id:2,
          title:"Lorem ipsum dolor sit amet consectetur adipisicing elit.",
          desc:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati fuga ullam quia perspiciatis veritatis illo, harum eum ea blanditiis, doloribus, rerum eaque numquam sed dolore ad eius! Incidunt, nihil optio",
          img:"https://th.bing.com/th/id/OIP.SV7Iwq2s24LCuSeZMBKsDAHaEz?rs=1&pid=ImgDetMain"
        },
        {
          id:3,
          title:"Lorem ipsum dolor sit amet consectetur adipisicing elit.",
          desc:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati fuga ullam quia perspiciatis veritatis illo, harum eum ea blanditiis, doloribus, rerum eaque numquam sed dolore ad eius! Incidunt, nihil optio",
          img:"https://th.bing.com/th?id=OIF.r%2bf5%2f4kAQ%2fVJzGlyk1HUow&rs=1&pid=ImgDetMain"
        },
         {
          id:4,
          title:"Lorem ipsum dolor sit amet consectetur adipisicing elit.",
          desc:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati fuga ullam quia perspiciatis veritatis illo, harum eum ea blanditiis, doloribus, rerum eaque numquam sed dolore ad eius! Incidunt, nihil optio",
          img:"https://th.bing.com/th/id/R.ee22f68e9b3fc13bba05a3f4426a1b8a?rik=LJK8d02IM%2fcl5A&riu=http%3a%2f%2fstatic1.squarespace.com%2fstatic%2f5dd00a859795d6755ad9f0c1%2f5dd00f154149017c673f79ba%2f603da9fe3fd6453571829bf1%2f1654902425520%2f%3fformat%3d1500w&ehk=Pee9CYfHDUMOcCopVjX%2bYNHpWR%2b%2bKTYFWXiRpQzVfTc%3d&risl=&pid=ImgRaw&r=0"
        },
    ]
  return (
    <div className='menu '>
      <h1>
        Other Posts you may like
      </h1>
      {Posts.map((post)=>(
        <div className="postList" key={post.id}>
            <div className="postItem">
           <img src={post.img} alt="" />
            <h2>{post.title}</h2>
            <button className='button'>Read More</button>     
            </div>
            
        </div>
      ))}
    </div>
  )
}

export default Menu
