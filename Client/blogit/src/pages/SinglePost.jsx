import React from 'react'
import '../components/Styles/SinglePost.css'
import Edit from '../assets/edit3.svg'
import Delete from '../assets/delete.svg'

import {Link } from 'react-router-dom'
import Menu from '../components/Menu'

const SinglePost = () => {
  return (
    <div className='single'>
      <div className="content-left">
        <img src="https://th.bing.com/th/id/OIP.PyJbDNG38QBr9AXCxTRJgQHaEK?rs=1&pid=ImgDetMain" alt="" />
        <div className="user">
          <img src="https://www.gannett-cdn.com/presto/2021/04/15/USAT/561c6a26-be46-44e3-9b1b-d89a656f987a-2021-04-15_Steph_Curry.jpg?crop=2012,1132,x1,y96&width=2012&height=1132&format=pjpg&auto=webp" alt="" />
        </div>
        <div className="edit">
          <div className="icons">
            <Link to={`/write?edit=2`}>
              <img src={Edit} alt="" />
            </Link>
            <img src={Delete} alt="" />
          </div>
        </div>
        <div className="info">
          <span>John</span>
          <p>posted 2 days ago </p>
        </div>
        <div className="the-post">
           <h1>Lorem ipsum dolor sit amet.</h1>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris eu elit eu orci rhoncus congue in in lacus. Praesent at felis ac magna mollis porta sed in massa. Cras nisl mauris, viverra ac viverra ut, porta at nibh. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. In accumsan erat arcu. Curabitur a vestibulum ante, eu efficitur massa. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Nam porta placerat diam, ultrices vestibulum risus semper non.

Nulla in nisi et nisl suscipit condimentum nec sed orci.

<br/> Fusce lacinia, dui quis ornare vehicula, libero metus bibendum dui, pretium pellentesque arcu risus vitae urna. Nulla condimentum quis arcu nec finibus. Cras at placerat urna, sit amet ullamcorper sapien. Cras mi mi, blandit a nisl a, convallis interdum dolor. In hac habitasse platea dictumst. Nunc vitae ex nec elit eleifend dignissim. Suspendisse odio felis, commodo non mattis auctor, posuere ut leo. Donec quis cursus risus. Suspendisse elementum eu metus non efficitur.

Praesent tellus turpis, hendrerit vel rhoncus eget, pretium vitae ligula. Suspendisse potenti. Phasellus rhoncus elit sit amet iaculis venenatis.<br/> Ut pulvinar, ipsum volutpat condimentum egestas, sapien metus ullamcorper massa, at mollis sem magna at neque. Nullam rutrum placerat quam, quis maximus magna sagittis nec. Phasellus porttitor cursus tincidunt. Pellentesque ut volutpat purus. Nulla facilisi. Vestibulum ac massa orci. Duis tempus erat id euismod mattis. Fusce porttitor congue facilisis. Donec ligula ipsum, vestibulum sed risus et, faucibus fringilla ipsum. Maecenas mi libero, tincidunt volutpat scelerisque a, ullamcorper vitae quam. Integer accumsan risus urna. Aenean vulputate odio lorem, sit amet feugiat purus mattis et.

In lobortis condimentum odio eget sagittis.<br/> Maecenas hendrerit convallis lectus at elementum. Nam vitae lectus quis neque auctor feugiat. Cras placerat nisl nibh, ut euismod nibh varius non. Curabitur ac turpis odio. Donec luctus purus vitae sapien pulvinar, vitae ullamcorper tellus rutrum. Aliquam sollicitudin aliquet molestie. Donec pellentesque nibh vel convallis ornare.

Sed lacinia ornare orci vel scelerisque. Integer volutpat eleifend arcu at maximus. Vestibulum accumsan sem ex, in porta mi sodales a. Aliquam sit amet odio eget tortor fringilla condimentum hendrerit non tortor. Pellentesque nec est ultricies, commodo neque in, rhoncus nisi. Aliquam imperdiet nunc orci. Praesent vel neque ac lorem consequat sagittis. Donec nisi ligula, elementum ac ullamcorper id, vulputate vel ligula. Donec nec velit dui.</p>
        </div>
       
      </div>
      <Menu/>
    </div> 
  )
}

export default SinglePost
