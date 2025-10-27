import React, { useEffect, useState } from 'react';
import axios from 'axios';

function BloggerProfile({ bloggerId }) {
    const [blogger, setBlogger] = useState({});
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        const fetchBloggerData = async () => {
            const userResponse = await axios.get(`/api/users/${bloggerId}`);
            const postsResponse = await axios.get(`/api/posts?userId=${bloggerId}`);
            setBlogger(userResponse.data);
            setPosts(postsResponse.data);
        };

        fetchBloggerData();
    }, [bloggerId]);

    return (
        <div>
            <h2>{blogger.username}'s Profile</h2>
            <p>Email: {blogger.email}</p>
            <h3>Posts:</h3>
            <ul>
                {posts.map((post) => (
                    <li key={post.id}>
                        <h4>{post.title}</h4>
                        <p>{post.content}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default BloggerProfile;
