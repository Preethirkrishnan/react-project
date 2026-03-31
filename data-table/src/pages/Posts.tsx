import axios from "axios";
import { useEffect, useRef, useState } from "react";

const BASE_URL = "https://jsonplaceholder.typicode.com";

interface Post {
  id: number;
  title: string;
}

const Posts = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState();
  const [page, setPage] = useState(0);

  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const fetchPosts = async () => {
        abortControllerRef.current?.abort();
        abortControllerRef.current = new AbortController();

      setIsLoading(true);

      try {
        const response = await axios.get(`${BASE_URL}/posts?page=${page}`, {
            signal: abortControllerRef.current?.signal,
        });
        setPosts(response.data);
      } catch (e: any) {
        console.log(e);
        if(e.name === "AbortError"){
            console.log("Aborted");
            return;
        }
        setError(e);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPosts();
  }, [page]);

  return (
    <div>
      <h1>Data Fetching in React</h1>
      <button onClick={() => setPage(page + 1)}>Increment page ({page})</button>

      {isLoading && <h4>Loading...</h4>}
      {error && <p>Something went wrong, please try again!</p>}

      {!isLoading && !error && (
        <ul>
          {posts.map((post) => (
            <li key={post.id}>{post.title}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Posts;
