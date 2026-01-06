import Car from "../../models/cars.model.js";

const carResolvers = {
  Query: {
    getAllCars: async () => {
      return await Car.find({});
    },
    getAllCarById: async (_, { id }) => {
      return await Car.findById(id);
    },
  },
  Mutation: {
    createCar: async (_, { name, color }) => {
      const newCar = new Car({ name, color });
      return await newCar.save();
    },
    updateCar: async (_, { id, name, color }) => {
      return await Car.findByIdAndUpdate(
        id,
        { name, color },
        { new: true } 
      );
    },
    deleteCar: async (_, { id }) => {
      await Car.findByIdAndDelete(id);
      return "Car deleted successfully";
    },
  },
};

export default carResolvers;
