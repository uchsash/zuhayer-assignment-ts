# ব্লগ টাস্কের দুটি প্রশ্নের উত্তর
## What are some differences between interfaces and types in TypeScript?
**উত্তর:** কাজের দিক থেকে ভাবলে টাইপস্ক্রিপ্টে Interface এবং type (বা টাইপ এলিয়াস) প্রায় একরকম। তবে এদের মধ্যে কিছু পার্থক্যও আছে।
- প্রথমত, সিনট্যাক্সগত পার্থক্য: type-কে ডিক্লেয়ার করতে হয় 'type' দিয়ে, এবং এসাইন করতে হয় এসাইন (=) অপারেটর দিয়ে। যেমন
  ```
  type Book = {
  name: string;
  rating: string;
  }
  ```
  কিন্তু Interface-কে ডিক্লেয়ার করতে হয় 'interface' দিয়ে, এবং কোনো এসাইন অপারেটর লাগে না। যেমন
  ```
  interface Book {
  title: string,
  author: string,
  }
  ```
- দ্বিতীয়ত, Interface প্রিমিটিভ টাইপ, যেমন বুলিয়ান; ইউনিয়ন টাইপ বা টাপলসের ক্ষেত্রে ব্যবহার করা যায় না, কিন্তু type এগুলোর ক্ষেত্রে ব্যবহার করা যায়। Interface শুধু অবজেক্টের জন্য ব্যবহার করা যায়।
- তৃতীয়ত, একই নামের দুটি type লিখলে টাইপস্ক্রিপ্ট এরর দিবে, কিন্তু একই নামের দুটি Interface-কে টাইপস্ক্রিপ্ট একটি ইন্টারফেস হিসেবে ধরে মার্জ করে ফেলে। যেমন
  ```
  interface Students {
  name: string;
  age: number;
  }

  interface Students {
  email: string;
  }
  const someone: Students = {
  name: "Miraz",
  age: 20,
  email: 'miraz@gmail.com'
  };

  console.log(someone);
  ```
- চতুর্থত, একাধিক type থেকে Intersection type বানানো যায়, তবে একাধিক Interface থেকে Intersection Interface বানানো যায় না। তবে Interface-কে extend করা যায়।

  ```
  interface User {
    name: string;
    email: string;
  }
  
  interface Admin extends User {
    role: string;
  }
  ```
- পঞ্চমত, type দিয়ে মূলত একাধিক টাইপকে একসঙ্গে করে type ডিক্লেয়ার করা যায়, যেটা Interface-এ করা যায় না। Interface মূলত ক্লাসের ছাঁচ হিসেবে কাজ করে।

## Provide an example of using union and intersection types in TypeScript.
**উত্তর :** Union type এবং Intersection type-এর একটি করে উদারহণ :
- ** Union type (|)**
  ```
  type mixedFormat = string | number | boolean;
  
  function formatValue (value: mixedFormat): mixedFormat {
      if(typeof value === 'string'){
          return value.toUpperCase();
      } else if (typeof value === 'number'){
          return value * 10;
      }else {
          return !value;
      }
  }
  
  console.log(formatValue('hello'));
  console.log(formatValue(5));
  console.log(formatValue(true));
  ```
- **Intersection type (&)**
```
  type FrontendDeveloper = {
      frontendSkills: string[];
  };
  
  type BackendDeveloper = {
      backendSkills: string[];
  };
  
  type FullStackDeveloper = FrontendDeveloper & BackendDeveloper;
  
  const developer: FullStackDeveloper = {
      frontendSkills: ['HTML', 'CSS', 'JS', 'React'],
      backendSkills: ['Node.js', 'MongoDB']
  }
  
  console.log(developer);
```
