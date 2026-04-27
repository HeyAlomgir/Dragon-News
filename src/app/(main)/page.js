
const getCategories=async()=>{
  const res = await fetch("https://openapi.programming-hero.com/api/news/categories");
  const data =await res.json();
  return data.data.news_category;
}

export default async function Home() {

  const categories = await getCategories();
  console.log(categories);

  return (
   <div className="container mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 mt-10">
    

     <div className=" col-span-1 md:col-span-3">
      <h1 className="font-bold text-lg">All Categroy</h1>

     <ul className="flex flex-col gap-5 mt-6">
      {categories.map(category => <li key={category.category_id}
      className="bg-slate-100 p-2 rounded-md font-bold text-center text-md"
      >{category.category_name}</li>)}
     </ul>

     </div>


     <div className="bg-purple-400 col-span-1 md:col-span-6">
      <h1>Dragon News Home</h1>
     </div>


     <div className="bg-yellow-400 col-span-1 md:col-span-3">
      <h1>Login With</h1>
     </div>
  
   </div>
  );
}
