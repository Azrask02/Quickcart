import { useParams } from "react-router-dom";

function CategoryPage() {

  const { category } = useParams();

  return (
    <div>
      <h2>Category: {category}</h2>
    </div>
  );
}

export default CategoryPage;