import { useState, useEffect } from 'react';
import BackButton from '../components/BackButton';
import Spinner from '../components/Spinner';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

export default function EditBook() {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [publishYear, setpublishYear] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();
  useEffect(() => {
    const fetchBook = async () => {
      try {
        setLoading(true);
        const response = axios.get(`http://localhost:5555/books/${id}`)
        setTitle(response.data.title);
        setAuthor(response.data.author);
        setpublishYear(response.data.publishYear);
      }catch(error){
        console.log(error);
        // alert("something went wrong")
      }finally{
        setLoading(false);
      }
    }
    fetchBook();
  }, [])
  const handleEditBook = async () => {
    const data = {
      title,
      author,
      publishYear
    };
    try {
      setLoading(true);
      await axios.put(`http://localhost:5555/books/${id}`, data);
    } catch (error) {
      console.log(error);
      alert("An error happend. Please check console")
    } finally {
      setLoading(false);
      navigate("/");
    }
  }

  return (
    <div className='p-4'>
      <BackButton />
      <h1 className='text-3xl my-4'>Edit Book</h1>
      {loading ? <Spinner /> : ''}
      <div className='flex felx-col border-2 border-sky-400 rounded-xl w-fit p-4 mx-auto'>
        <div className='my-4'>
          <label className="text-xl mr-4 text-gray-500">Title</label>
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="border-2 border-gray-500 px-4 py-2 w-full" />
        </div>
        <div className='my-4'>
          <label className="text-xl mr-4 text-gray-500">Author</label>
          <input type="text" value={author} onChange={(e) => setAuthor(e.target.value)} className="border-2 border-gray-500 px-4 py-2 w-full" />
        </div>
        <div className='my-4'>
          <label className="text-xl mr-4 text-gray-500">publishYaer</label>
          <input type="text" value={publishYear} onChange={(e) => setpublishYear(e.target.value)} className="border-2 border-gray-500 px-4 py-2 w-full" />
        </div>

        <button classNAme="p-2 border-2 border-black bg-sky-300 m-8" onClick={handleEditBook}>Save</button>

      </div>
    </div>
  )
}
