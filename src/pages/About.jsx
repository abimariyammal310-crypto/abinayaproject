
import React, { useEffect, useState } from 'react';
import axios from 'axios';

const About  = () => {
      const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch data inside useEffect
    axios.get('http://localhost:3001/posts')
      .then(response => {
        setData(response.data);
        setLoading(false);
      })
      .catch(error => console.error(error));
  }, []);

 if (loading) return <div>Loading...</div>;
  return (
    <>
    
<ul>{data.map(post => <li key={post.id}> img= {post.img}<br/>fishname:{post.fishname}<br/>des:{post.des}<br/>price:{post.price}</li>)}</ul>;
    </>
  )
}

export default About 
