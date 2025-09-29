import { useFetchTasks } from "./ReactQueryCustomHook";
import SingleItem from "./SingleItem";

const Items = () => {

     const { data, isLoading, isError } = useFetchTasks();
 

     if (isLoading) {
       return <h2>Loading...</h2>;
     }
     if (isError) {
       return <h2>there was an error..</h2>;
     }
  return (
    <div className="items">
      {data.data.taskList.map((item) => {
        return (
          <SingleItem key={item.id} item={item}/>
        );
      })}
    </div>
  );
}
export default Items