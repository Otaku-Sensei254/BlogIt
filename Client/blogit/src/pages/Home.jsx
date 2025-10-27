import React from 'react'
import Navbar from '../components/Navbar'
import { Link } from 'react-router-dom'
import '../components/Styles/Home.css'
const Home = () => {

  const Posts = [
    {
      id:1,
      title:"lorem 1",
      desc:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati fuga ullam quia perspiciatis veritatis illo, harum eum ea blanditiis, doloribus, rerum eaque numquam sed dolore ad eius! Incidunt, nihil optio",
      img:"https://th.bing.com/th/id/OIP.PyJbDNG38QBr9AXCxTRJgQHaEK?rs=1&pid=ImgDetMain"
    },
    {
      id:2,
      title:"lorem 2",
      desc:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati fuga ullam quia perspiciatis veritatis illo, harum eum ea blanditiis, doloribus, rerum eaque numquam sed dolore ad eius! Incidunt, nihil optio",
      img:"https://th.bing.com/th/id/OIP.SV7Iwq2s24LCuSeZMBKsDAHaEz?rs=1&pid=ImgDetMain"
    },
    {
      id:3,
      title:"lorem 3",
      desc:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati fuga ullam quia perspiciatis veritatis illo, harum eum ea blanditiis, doloribus, rerum eaque numquam sed dolore ad eius! Incidunt, nihil optio",
      img:"https://th.bing.com/th?id=OIF.r%2bf5%2f4kAQ%2fVJzGlyk1HUow&rs=1&pid=ImgDetMain"
    },
     {
      id:4,
      title:"lorem 4",
      desc:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati fuga ullam quia perspiciatis veritatis illo, harum eum ea blanditiis, doloribus, rerum eaque numquam sed dolore ad eius! Incidunt, nihil optio",
      img:"https://th.bing.com/th/id/R.ee22f68e9b3fc13bba05a3f4426a1b8a?rik=LJK8d02IM%2fcl5A&riu=http%3a%2f%2fstatic1.squarespace.com%2fstatic%2f5dd00a859795d6755ad9f0c1%2f5dd00f154149017c673f79ba%2f603da9fe3fd6453571829bf1%2f1654902425520%2f%3fformat%3d1500w&ehk=Pee9CYfHDUMOcCopVjX%2bYNHpWR%2b%2bKTYFWXiRpQzVfTc%3d&risl=&pid=ImgRaw&r=0"
    },
  ]
  return (
    <div className='Home'>
      
      <div className="posts">
        {Posts.map((post)=>(
          <div className="post" key={post.id}>
            <div className="post-img">
          <img src={post.img} alt="" />
            </div>
            <div className="content">
              <Link to={`/post/${post.id}`} className='link'>
              <h1>{post.title}</h1>
             </Link>
               <p>{post.desc}</p>
              <button className='button'><Link to='/single-post'>Read More</Link></button>
            </div>
          </div>
        ))}
      </div>
      </div>
  )
}

export default Home