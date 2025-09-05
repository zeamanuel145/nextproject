import Link from 'next/link';
import SearchForm from '../../components/searchform';
import StartupCards from '../../components/startupcards'; 
import {STARTUP_QUERY} from '@/sanity/lib/queries';
import {StartupCardsType} from '@/components/startupcards';
import { sanityFetch, SanityLive } from '@/sanity/lib/live';

export default async function Home({searchParams}:{
  searchParams:Promise<{ query?: string }>
}) {
  const  query  = (await searchParams).query;
  const params = {search: query || null};
  //const post = await client.fetch(STARTUP_QUERY);
const { data: post } = await sanityFetch({ query: STARTUP_QUERY,params });

  console.log("Posts:", post);
  
  return (
    <>
    <section>
   <div className="relative bg-gradient-to-r from-blue-500 to-indigo-600 w-full h-[700px] flex items-center justify-center text-center overflow-hidden">
  {/* Background shapes */}
  <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
  <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-pink-300 rounded-full mix-blend-multiply filter blur-2xl opacity-40 animate-pulse"></div>

  {/* Content */}
  <div className="relative z-10 max-w-2xl px-6">
    <h1 className="text-5xl md:text-6xl font-extrabold text-white drop-shadow-lg">
      Welcome to <span className="text-yellow-300">Next.js</span>!
    </h1>
    <p className="mt-6 text-xl md:text-2xl text-white/90">
      Build blazing-fast websites with React, Tailwind CSS, and TypeScript.
    </p>
    <div className="mt-8 flex justify-center gap-4">
      <Link
        href="/get-started"
        className="px-6 py-3 bg-yellow-400 text-black font-semibold rounded-lg shadow-lg hover:bg-yellow-500 transition"
      >
        Get Started
      </Link>
      <Link
        href="/learn-more"
        className=" px-6 py-3 border border-white text-white font-semibold rounded-lg hover:bg-white hover:text-black transition"
      >
        Learn More
      </Link>
    </div>
    <SearchForm  query={query} />
  </div>
  
</div>

</section>

    <section className='p-10 '>
      <p>
        {query ? `You searched for: "${query}"` : 'ALL STARTUP'}
      </p>
      <ul className='grid md:grid-cols-3 sm:grid-cols-2 gap-5'>
        {post?.length > 0 ? (
          post.map((post: StartupCardsType) =>
            <StartupCards key={post?._id} post={post} />
          )
        ) : (
          <p>No posts found.</p>
        )}
      </ul>
      
    </section>
    <SanityLive />
    </>

  );
}
