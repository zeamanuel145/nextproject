import { formatDate } from "@/lib/utils";
import { Eye } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "./ui/button";
import { Author, Startup } from "@/sanity/types";
export type StartupCardsType = Omit<Startup, "author"> & {author?: Author};


const StartupCards = ({post}: {post: StartupCardsType}) => {
    const { _id, title, author, views, description, image, category, _createdAt } = post;
    

    return(
       <li className="border border-gray-200 p-6 rounded-xl hover:shadow-xl transition-shadow duration-300 bg-white">
  <div className="flex justify-between items-center gap-5">
    <p className="text-2xl font-semibold text-gray-800">
      {post ? formatDate(_createdAt) : "No date"}
    </p>
    <div className="flex items-center gap-2 text-gray-500">
      <Eye className="w-5 h-5" />
      <span className="text-sm font-medium">{views}</span>
    </div>
  </div>

  <div className="flex justify-between items-start mt-5 gap-6">
    <div className="flex flex-col gap-1">
      <Link href={`/user/${author?._id}`}>
        <p className="text-green-600 font-medium hover:underline line-clamp-1">
          {author?.name}
        </p>
      </Link>
      <Link href={`/startup/${_id}`}>
        <p className="text-gray-900 font-bold hover:underline line-clamp-1">
          {title}
        </p>
      </Link>
    </div>

    <Link href={`/user/${author?._id}`} className="flex-shrink-0">
      <Image
        src="https://i.pinimg.com/564x/3b/4e/c9/3b4ec9a8f5d73c2fdd6f5e9e95ac8b4d.jpg"
        alt="placeholder"
        width={60}
        height={40}
        className="rounded-lg object-cover"
      />
    </Link>
  </div>

  <Link href={`/startup/${_id}`} className="block mt-4">
    <p className="text-gray-500 text-sm line-clamp-2 mb-2">{description}</p>
    <img
      src={image}
      alt="placeholder"
      className="w-full h-40 object-cover rounded-lg"
    />
  </Link>

  <div className="mt-5 flex justify-between items-center gap-4">
    <Link
      href={`/?query=${category?.toLowerCase()}`}
      className="text-blue-600 text-sm font-medium hover:underline"
    >
      {category}
    </Link>

    <Button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
      <Link href={`/startup/${_id}`}>Details</Link>
    </Button>
  </div>
</li>


    );
}
export default StartupCards;