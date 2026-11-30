import './PostList.css';
import Post from './Post';

function PostList({ posts, usuario, onEditar, onEliminar }) {
  return (
    <ul id="lista-posts">
      {posts?.map((post) => (
        <li key={post._id}>
          <Post
            post={post}
            usuario={usuario}
            onEditar={onEditar}
            onEliminar={onEliminar}
          />
        </li>
      ))}
    </ul>
  );
}

export default PostList;
