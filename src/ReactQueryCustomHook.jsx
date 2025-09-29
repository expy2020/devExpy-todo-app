import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import customFetch from "./Utils"
import { toast } from "react-toastify"


export const useFetchTasks = () => {

    const { data, isLoading, isError, error } = useQuery({
        queryKey: ['tasks'],
        queryFn: () => customFetch.get('/')
    })

    return { data, isLoading, isError, error }
}

export const useCreateTask = () => {
    const queryClient = useQueryClient();
    const { mutate: createTask, isPending} = useMutation({
      mutationFn: (taskTitle) => customFetch.post("/", { title: taskTitle }),
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["tasks"] });
        toast.success("Task added successfully");
      },
      onError: (error) => {
        toast.error(error.response.data.msg);
      },

    });
    return {createTask, isPending };
}

export const useEditTask = () => {
  const queryClient = useQueryClient();
  const { mutate: editTask } = useMutation({
    mutationFn: ({taskId, isDone}) => customFetch.patch(`/${taskId}`, {isDone }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
  });
  return { editTask };
};


export const useDeleteTask = () => {
  const queryClient = useQueryClient();
  const { mutate: deleteTask, isPending } = useMutation({
    mutationFn: ({ taskId }) =>
      customFetch.delete(`/${taskId}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
  });
  return { deleteTask, isPending };
};