import { useNavigate } from "react-router-dom";


const ProductItems = ({title,description,thumbnail,rating,id}) => {
  const navigate = useNavigate();
  return (
    <div onClick={()=>navigate(`/product/${id}`)} className=" flex flex-col text-center h-[250px] w-[250px] border border-gray-300 rounded-md p-2">
      {
        <img
        className="h-[100px] w-[100px] object-contain mx-auto"
        src={thumbnail}
      /> 
      }
      <div>
        <h1 className="">{title}</h1>
        <p className="line-clamp-1 text-neutral-400 text-sm">{description}</p>
        <p className="text-yellow-500">Rating: {rating.toFixed(1)} ★</p>
      </div>
      <div>
        <button className="bg-yellow-500 text-black px-8 py-2 rounded mt-2">
          See Details
        </button>
      </div>
    </div>
  );
};

export default ProductItems;
