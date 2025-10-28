import React from "react";
import {
  Card,
  CardContent,
  Typography,
  Button,
  CardActions,
} from "@mui/material";

const DoctorCard = ({ doctor }) => {
  return (
    <Card className="border-s-4 rounded-full w-[300px] max-w-sm mx-auto my-4 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 p-[1px]" style={{
      background: "#3b82f6",
    }}>
      <div className="flex justify-center mt-6">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtBKJC0L5QI8i-5RuNQuv42NnX_HuU8q0jGg&s"
          alt="Doctor"
          className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-md"
        />
      </div>

      <CardContent className="text-center">
        <Typography gutterBottom variant="h6" component="div" className="text-white font-semibold">
         Doctor: {doctor.first_name} {doctor.last_name}
        </Typography>
        {/* <Typography variant="body2" color="text.secondary" className="mt-1">
          <span className="font-semibold text-black">Chuyên môn:</span> {doctor.bio || "Chưa cập nhật"}
        </Typography>
        <Typography variant="body2" color="text.secondary" className="mt-1">
          <span className="font-semibold text-black">Kinh nghiệm:</span>{" "}
          {doctor.experience_year ? `${doctor.experience_year} năm` : "Chưa rõ"}
        </Typography> */}
      </CardContent>


    </Card>
  );
};

export default DoctorCard;
