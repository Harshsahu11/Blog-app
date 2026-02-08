import React , {useState , useEffect} from 'react'
import axios from 'axios';

const Feed = () => {

    const [posts,setPosts] = useState([
        {
            _id:"1",
            image:"https://imgs.search.brave.com/kXt8pmDrpl441mMpjdnWJoljXVKVrbSOvqukpG_7obs/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL1Mv/YXBsdXMtbWVkaWEt/bGlicmFyeS1zZXJ2/aWNlLW1lZGlhLzZi/ZmY3MDZkLTA3NzAt/NDNkMC1iY2M3LWE2/N2EwNDAwZmZmYy5f/X0NSMCwwLDEzMDAs/NzAwX1BUMF9TWDY1/MF9WMV9fXy5qcGc",
            caption:"Happy",
        }
    ])

    useEffect(()=>{

        axios.get("http://localhost:3000/posts")
        .then((res)=>{
            setPosts(res.data.posts);
        })
    },[])

  return (
    <section className='feed-section'>
        {
            posts.length > 0 ? (
                posts.map((post)=>(
                    <div key={post._id} className='post-card'>
                        <img src={post.image} alt={post.caption} />
                        <p>{post.caption}</p>
                    </div>
                ))
            ) : (
                <h1>No Posts available</h1>
            )
        }
    </section>
  )
}

export default Feed