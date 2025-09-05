import { formatDate } from "@/lib/utils";
import { client } from "@/sanity/lib/client";
import { STARTUP_QUERY_BY_ID } from "@/sanity/lib/queries";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link"; 
import markdownit from "markdown-it";
import { Skeleton } from "@/components/ui/skeleton";
import { Suspense } from "react";
import Views from "@/components/view";


const md = markdownit();

export const expreimental_ppr = true;
const StartUpPage = async ({params}: {params: Promise<{id: string}>}) => {
    const id = (await params).id;
    const post = await client.fetch(STARTUP_QUERY_BY_ID, {id});
    if(!post) return notFound();
    const parsedContent = md.render(post?.pitch || '');
    return (
        <>
            <section className="flex flex-col gap-3 max-w-4xl mx-auto mt-10 px-4">
  <p className="text-sm text-gray-400 tracking-wide uppercase">
    {formatDate(post._createdAt)}
  </p>
  <h1 className="text-5xl font-extrabold text-gray-900 leading-snug drop-shadow-sm">
    {post.title}
  </h1>
  <p className="text-lg text-gray-600 leading-relaxed max-w-3xl">
    {post.description}
  </p>
</section>

<section className="mt-16">
  <h2 className="text-3xl font-bold text-gray-900 mb-6 relative inline-block">
    Image
    <span className="absolute -bottom-1 left-0 w-12 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></span>
  </h2>

  <Image
    src="https://i.pinimg.com/564x/3b/4e/c9/3b4ec9a8f5d73c2fdd6f5e9e95ac8b4d.jpg"
    alt={post.title}
    width={500}
    height={300}
    className="object-cover rounded-2xl shadow-lg transition-transform duration-500 hover:scale-[1.03]"
  />

  <div className="mt-12 bg-gray-50 border border-gray-200 rounded-xl p-6 shadow-sm">
    <div className="flex items-center justify-between mb-6">
      <Link
        href={`/author/${post.author._id}`}
        className="flex items-center gap-4 group"
      >
        <Image
          src="https://i.pinimg.com/564x/3b/4e/c9/3b4ec9a8f5d73c2fdd6f5e9e95ac8b4d.jpg"
          alt={post.author.name}
          width={48}
          height={48}
          className="rounded-full border-2 border-white shadow-md group-hover:scale-105 transition-transform duration-300"
        />
        <span className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors text-lg">
          {post.author.name}
        </span>
      </Link>
      <p className="text-sm text-gray-500 italic">
        {formatDate(post.catogory)}
      </p>
    </div>

    <h2 className="text-3xl font-bold text-gray-900 mb-4">Pitch Details</h2>
    {parsedContent ? (
      <article
        className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-p:text-gray-700 prose-a:text-blue-600 hover:prose-a:text-blue-800 prose-li:marker:text-blue-500 leading-relaxed"
        dangerouslySetInnerHTML={{ __html: parsedContent }}
      />
    ) : (
      <p className="text-gray-500 italic">No content available.</p>
    )}
  </div>

    <Suspense fallback={<Skeleton />}>
      <Views id={id} />

    </Suspense>
</section>



        </>
    );
};

export default StartUpPage;