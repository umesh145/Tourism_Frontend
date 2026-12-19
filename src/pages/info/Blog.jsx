import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBookOpen, faSearch } from '@fortawesome/free-solid-svg-icons';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const Blog = () => {
  const [loading, setLoading] = useState(true);
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const loadPosts = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/travel-guides`, {
          params: { sort: 'latest', limit: 24 }
        });
        setPosts(res.data.guides || []);
      } catch {
        setPosts([]);
      } finally {
        setLoading(false);
      }
    };
    loadPosts();
  }, []);

  const filteredPosts = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return posts;
    return posts.filter((post) => {
      const title = String(post.title || '').toLowerCase();
      const excerpt = String(post.excerpt || '').toLowerCase();
      return title.includes(query) || excerpt.includes(query);
    });
  }, [posts, search]);

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <section className="rounded-3xl bg-gradient-to-r from-cyan-900 via-slate-900 to-indigo-900 p-8 text-white shadow-xl">
          <p className="text-xs font-bold uppercase tracking-wide text-cyan-100">Company</p>
          <h1 className="mt-2 text-4xl font-black">Blog</h1>
          <p className="mt-3 max-w-2xl text-sm text-cyan-100">
            Destination stories, planning ideas, and practical travel insights from our editorial stream.
          </p>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="relative">
            <FontAwesomeIcon icon={faSearch} className="absolute left-3 top-1/2 -translate-y-1/2 transform text-slate-400" />
            <input
              type="text"
              placeholder="Search blog articles..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="input pl-10"
            />
          </div>
        </section>

        {loading ? (
          <div className="flex min-h-[220px] items-center justify-center">
            <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-cyan-800"></div>
          </div>
        ) : (
          <section className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredPosts.map((post) => (
              <article key={post._id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <img src={post.image || '/tourism.svg'} alt={post.title} className="h-48 w-full object-cover" />
                <div className="p-5">
                  <p className="text-xs font-bold uppercase tracking-wide text-cyan-800">{post.category || 'Travel'}</p>
                  <h2 className="mt-1 text-lg font-extrabold text-slate-900">{post.title}</h2>
                  <p className="mt-2 line-clamp-3 text-sm text-slate-600">{post.excerpt}</p>
                  <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
                    <span>{post.readTime || '5 min read'}</span>
                    <span>{post.date ? new Date(post.date).toLocaleDateString() : ''}</span>
                  </div>
                  <Link
                    to={`/travel-guides/${post._id}`}
                    className="mt-4 inline-block rounded-xl bg-cyan-800 px-4 py-2 text-sm font-bold text-white hover:bg-cyan-900"
                  >
                    Read Article
                  </Link>
                </div>
              </article>
            ))}

            {filteredPosts.length === 0 && (
              <div className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
                <FontAwesomeIcon icon={faBookOpen} className="mr-2 text-cyan-800" />
                No blog posts found for this search.
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
};

export default Blog;
