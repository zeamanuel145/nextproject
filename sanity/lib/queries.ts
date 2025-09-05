import { defineQuery } from 'next-sanity';

export const STARTUP_QUERY = defineQuery(`*[_type == "startup" && defined(slug.current) && !defined($search) || title match $search || category match $search || author->name match $search] | order(_createdAt desc){
  _id,
  title,
  slug,
  _createdAt,
  name,
  description,
  author->{
    _id,
    name,
    bio,
    image
  },
  category,
  image,
  views
}`);


export const STARTUP_QUERY_BY_ID = defineQuery(`*[_type == "startup" && _id == $id][0]{
  _id,
  title,
  slug,
  _createdAt,
  name,
  description,
  author->{
    _id,
    name,
    bio,
    image
  },
  category,
  image,
  views,
  pitch
}`);