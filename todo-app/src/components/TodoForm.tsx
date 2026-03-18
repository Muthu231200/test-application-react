import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

import { TextField, Button, Box } from "@mui/material";

type TodoFormData = {
  title: string;
};

const schema = yup.object({
  title: yup.string().required("Title is required").min(3)
});

type Props = {
  onAdd: (title: string) => void;
};

export default function TodoForm({ onAdd }: Props) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<TodoFormData>({
    resolver: yupResolver(schema)
  });

  const onSubmit = (data: TodoFormData) => {
    onAdd(data.title);
    reset();
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      display="flex"
      gap={2}
      mb={2}
    >
      <TextField
        fullWidth
        label="Enter todo"
        {...register("title")}
        error={!!errors.title}
        helperText={errors.title?.message}
      />

      <Button
  type="submit"
  variant="contained"
  sx={{
    borderRadius: "12px",
    textTransform: "none",
    fontWeight: "bold",
    px: 3,
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    boxShadow: "0 4px 14px rgba(0,0,0,0.2)",
    "&:hover": {
      background: "linear-gradient(135deg, #5a67d8, #6b46c1)",
      transform: "scale(1.05)"
    }
  }}
>
  Add
</Button>
    </Box>
  );
}