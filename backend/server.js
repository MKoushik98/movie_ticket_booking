const express = require('express');
const app = express();
const port = 5000;
const mongoose = require('mongoose');
const asyncHandler = require("express-async-handler");
const multer = require('multer');
const cors = require('cors');
const bjs = require('bcryptjs');

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

const base_url = "http://localhost:5000";

//////////////////////////////////////////////////////////
// ✅ CONNECT MONGODB
//////////////////////////////////////////////////////////
const dbCon = "mongodb://127.0.0.1:27017/moviedb";
mongoose.connect(dbCon)
  .then(() => console.log("✅ Connected with MongoDB"))
  .catch(err => console.log("❌ MongoDB Connection Error:", err));

//////////////////////////////////////////////////////////
// 🎥 MOVIE MODEL
//////////////////////////////////////////////////////////
const movieSchema = new mongoose.Schema({
  movie_id: { type: String, require: [true, "Movie id is required"] },
  movie_name: { type: String, require: [true, "Movie name is required"] },
  movie_desc: { type: String, require: [true, "Movie desc is required"] },
  movie_gen: { type: String, require: [true, "Movie gen is required"] },
  movie_duration: { type: String, require: [true, "Movie duration is required"] },
  movie_year: { type: String, require: [true, "Movie year is required"] },
  movie_image: { type: String, require: [true, "Movie image is required"] },
  movie_trailer_link: { type: String, required: false } // <-- new field for YouTube link
},{versionKey:false});

const movieDetails = mongoose.model("movie_details_model", movieSchema,'movie_details');

//////////////////////////////////////////////////////////
// 👤 USER MODEL
//////////////////////////////////////////////////////////
const usersSchema = new mongoose.Schema({
  user_id: { type:String, require:[true,"User Id is required"] },
  user_name: { type:String, require:["User Name is required"] },
  user_phone: { type:String, require:[true,"User Phone is required"] },
  user_email: { type:String, require:[true,"User Email is required"] },
  user_password: { type:String, require:[true,"Password is required"] }
},{versionKey:false});

const userDetails = mongoose.model("user_Model",usersSchema,"user_details");

//////////////////////////////////////////////////////////
// 🖼️ MULTER UPLOAD CONFIG
//////////////////////////////////////////////////////////
const UploadStorage = multer.diskStorage({
  filename:(req,file,cb)=>{
    cb(null,Date.now()+"-"+Math.floor(Math.random()*9999)+"-"+file.originalname)
  },
  destination:"./public/uploads/"
});
const uploadObj = multer({ storage:UploadStorage });

//////////////////////////////////////////////////////////
// 🎬 MOVIE CONTROLLERS
//////////////////////////////////////////////////////////

// Add Movie
const addMovie = asyncHandler(async(req,res)=>{
  const { mname, mdesc, mgen, mdur, myear, mTrailerLink } = req.body;

  if(!req.file){
    return res.status(400).json({ msg:"Movie image is required" });
  }

  const MovieInfo = await movieDetails.create({
    movie_id: Math.floor(Math.random()*9999),
    movie_name: mname,
    movie_desc: mdesc,
    movie_duration: mdur,
    movie_gen: mgen,
    movie_year: myear,
    movie_image: base_url+"/uploads/"+req.file.filename,
    movie_trailer_link: mTrailerLink || "" // <-- YouTube link
  });

  res.status(200).json({ msg:"Movie added successfully", movie: MovieInfo });
});

// Get All Movies
const GetAllMovie = asyncHandler(async(req,res)=>{
  const AllMovies = await movieDetails.find().exec();
  if(AllMovies.length>0){
    res.status(200).json(AllMovies);
  } else{
    res.status(404).json({ msg:"No movie details found" });
  }
});

// Get Movie by ID
const GetMovieById = asyncHandler(async(req,res)=>{
  const getMovies = await movieDetails.findOne({"movie_id":req.params.id});
  if(getMovies){
    res.status(200).json(getMovies);
  } else{
    res.status(404).json({ msg:"No movies found" });
  }
});

// Update existing movie with YouTube link
const updateMovieTrailer = asyncHandler(async(req,res)=>{
  const { movie_id, trailer_link } = req.body;
  if(!movie_id || !trailer_link){
    return res.status(400).json({ msg:"Movie ID and Trailer link required" });
  }

  const updated = await movieDetails.updateOne(
    { movie_id: movie_id },
    { $set: { movie_trailer_link: trailer_link } }
  );

  if(updated.modifiedCount > 0){
    res.status(200).json({ msg:"Movie trailer link updated successfully" });
  } else{
    res.status(404).json({ msg:"Movie not found or already updated" });
  }
});

//////////////////////////////////////////////////////////
// 👤 USER CONTROLLERS
//////////////////////////////////////////////////////////

// Register User
const RegisterUser = asyncHandler(async(req,res)=>{
  console.log(req,res);
  let salt=await bjs.genSalt(10);
  let hash=await bjs.hash(req.body.upass,salt);
  const AddUser = await userDetails.create({
    user_id:Math.floor(Math.random()*9999),
    user_name:req.body.uname,
    user_phone:req.body.uphone,
    user_email:req.body.uemail,
    user_password:hash
  });
  if(AddUser){
    res.status(200).json({ msg:"User Registration successfully" });
  } else{
    res.status(403).json({ msg:"User Registration error" });
  }
});

// Login User
const LoginUser = asyncHandler(async(req,res)=>{
  const user = await userDetails.findOne({user_email:req.body.uemail});
  if(!user) return res.status(403).json({ msg:"Invalid Email id" });

  const userPass = await bjs.compare(req.body.upass,user.user_password);
  if(!userPass) return res.status(403).json({ msg:"Incorrect Password" });

  res.status(200).json({ msg:"Login Successful" });
});

//////////////////////////////////////////////////////////
// 🚦 ROUTES
//////////////////////////////////////////////////////////

// Movie Routes
app.get("/", GetAllMovie);
app.get("/:id", GetMovieById);
app.post("/add", uploadObj.single('mAvatar'), addMovie);
app.put("/updateTrailer", updateMovieTrailer); // <-- new route to update trailer link

// User Routes
app.post("/register", RegisterUser);
app.post("/login", LoginUser);

//////////////////////////////////////////////////////////
// 🚀 START SERVER
//////////////////////////////////////////////////////////
app.listen(port,()=>console.log(`App is running on http://localhost:${port}`));
