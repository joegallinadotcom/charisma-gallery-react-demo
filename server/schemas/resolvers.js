const { User, About, Gallery } = require("../models");
const { AuthenticationError } = require("apollo-server-express");
const { signToken } = require("../utils/auth");
const deleteWork = require("../utils/deleteWork");

const resolvers = {
  Query: {
    // me: async (parent, args, context) => {
    //   if (context.user) {
    //     const userData = await User.findOne({ _id: context.user._id }).select(
    //       "-__v -pw"
    //     );

    //     return userData;
    //   }

    //   throw new AuthenticationError("Not Logged In");
    // },
    about: async () => {
      return About.find();
    },
    gallery: async (parent, { id, display, year, orderBy }) => {
      const filter = {};
      if (typeof display === "boolean") filter.display = display;
      if (id !== undefined && id !== null) filter.id = id;
      if (year !== undefined && year !== null) filter.year = year;

      let sortOption = {};
      if (orderBy) {
        const [field, direction] = orderBy.split("_");
        sortOption[field] = direction === "ASC" ? 1 : -1;
      } else {
        sortOption.posted = -1;
      }

      return Gallery.find(filter).sort(sortOption);
    },
  },

  Mutation: {
    //   register: async (parent, args) => {
    //     const user = await User.create(args);
    //     const token = signToken(user);
    //     return { token, user };
    //   },
    //   login: async (parent, { un, pw }) => {
    //     const user = await User.findOne({ un });
    //     if (!user) {
    //       throw new AuthenticationError("Authentication Failure");
    //     }
    //     const correctPW = await user.isCorrectPassword(pw);
    //     if (!correctPW) {
    //       throw new AuthenticationError("Authentication Failure");
    //     }
    //     const token = signToken(user);
    //     return { token, user };
    //   },
    //   saveAbout: async (parent, { type, content }) => {
    //     try {
    //       const existing = await About.findOne({ type });
    //       if (existing) {
    //         existing.content = content;
    //         await existing.save();
    //         return existing;
    //       } else {
    //         const newEntry = await About.create({ type, content });
    //         return newEntry;
    //       }
    //     } catch (err) {
    //       throw new Error("Error saving about content: " + err.message);
    //     }
    //   },
    //   saveNewWork: async (
    //     parent,
    //     {
    //       display,
    //       display_order,
    //       year,
    //       title,
    //       medium,
    //       dimensions,
    //       statement,
    //       primary_img,
    //       detail_imgs,
    //     }
    //   ) => {
    //     try {
    //       const newWork = await Gallery.create({
    //         display,
    //         display_order,
    //         year,
    //         title,
    //         medium,
    //         dimensions,
    //         statement,
    //         primary_img,
    //         detail_imgs,
    //       });
    //       await newWork.save();
    //       return newWork;
    //     } catch (err) {
    //       throw new Error("Error saving new work: " + err.message);
    //     }
    //   },
    //   updateWork: async (parent, { id, input }) => {
    //     const updatedWork = await Gallery.findOneAndUpdate(
    //       { id },
    //       { ...input },
    //       { new: true }
    //     );
    //     if (!updatedWork) {
    //       throw new Error(`Gallery item with id ${id} not found`);
    //     }
    //     return updatedWork;
    //   },
    //   deleteWork,
  },
};

module.exports = resolvers;
