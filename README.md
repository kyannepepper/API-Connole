# HIG

* The two things I chose from HIG to impliment in my app was color and

## Color


Best practices

Avoid using the same color to mean different things. Use color consistently throughout your interface, especially when you use it to help communicate information like status or interactivity. For example, if you use your brand color to indicate that a borderless button is interactive, using the same or similar color to stylize noninteractive text is confusing.

https://developer.apple.com/design/human-interface-guidelines/color

In my app, I wanted to incorporate color gradients while still make sure the user experience is clear and a smooth. I chose to make the two option cards different colors to indicate that they have a different purpose and will take you to different pages. I consistently used black for all loading indicators because my apps accent color is black. I intentionally used blue for the text on the cards that are action phrases because it suggests that you can take an action. 

## Foundations - Color 


Best practices

Avoid using the same color to mean different things. Use color consistently throughout your interface, especially when you use it to help communicate information like status or interactivity. For example, if you use your brand color to indicate that a borderless button is interactive, using the same or similar color to stylize noninteractive text is confusing.

https://developer.apple.com/design/human-interface-guidelines/color

In my app, I wanted to incorporate color gradients while still make sure the user experience is clear and a smooth. I chose to make the two option cards different colors to indicate that they have a different purpose and will take you to different pages. I consistently used black for all loading indicators because my apps accent color is black. I intentionally used blue for the text on the cards that are action phrases because it suggests that you can take an action. 

## Components - Layout and organization - Boxes

Best practices

Consider using padding and alignment to communicate additional grouping within a box. A box’s border is a distinct visual element — adding nested boxes to define subgroups can make your interface feel busy and constrained.

Content

Provide a succinct introductory title if it helps clarify the box’s contents. The appearance of a box helps people understand that its contents are related, but it might make sense to provide more detail about the relationship. Also, a title can help VoiceOver users predict the content they encounter within the box.

https://developer.apple.com/design/human-interface-guidelines/boxes

In my app, I’m displaying a lot of data so I chose to use boxes to organize it. I chose not to include titles because each box consistently shows a quote, the author, and an action phrase, which makes the content self-explanatory. I aligned all elements neatly without nesting additional boxes. To improve usability, I made the entire box clickable and made it obvious when an action could be taken.


# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
