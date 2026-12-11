import React from 'react'
import Header from '../components/Header'
import { FaRecycle } from "react-icons/fa";
import { CiTrophy } from "react-icons/ci";
import { FaTree } from "react-icons/fa";
import { BsGiftFill } from "react-icons/bs";
import { Card } from "flowbite-react";
import { FaStar } from "react-icons/fa6";
import { Link } from 'react-router-dom';

export default function Dashboard() {
    const userToken=sessionStorage.getItem('userToken')

  return (
    <div>
      <Header/>
      
<div className="relative w-full overflow-hidden rounded-2xl">
  <img
    src="https://static.vecteezy.com/system/resources/thumbnails/038/954/820/small_2x/ai-generated-witness-the-transition-towards-sustainable-living-with-visuals-of-eco-friendly-practices-zero-waste-lifestyles-inspire-a-commitment-to-making-positive-changes-for-a-healthier-planet-photo.jpeg"
    alt="Eco friendly sustainable living"
    className="h-[650px] w-full object-cover"
  />

  {/* Dark overlay */}
  <div className="absolute inset-0 bg-black/45"></div>

  {/* Content */}
  <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">

    <span className="mb-4 rounded-full bg-green-500/20 px-4 py-2 text-sm font-semibold text-green-200 backdrop-blur-sm">
      🌱 Sustainable Living Starts Here
    </span>

    <h1 className="mb-4 max-w-3xl text-4xl font-extrabold tracking-tight text-white md:text-6xl">
      Make Every Choice a <span className="text-green-400">Greener</span> One
    </h1>

    <p className="mb-8 max-w-2xl text-base text-gray-100 md:text-lg">
      Discover eco-friendly habits, reduce waste, protect nature, and
      take small steps towards a cleaner and healthier planet.
    </p>

{
  userToken ?
<div>
  <Link to='/activities'>
            <button
      type="button"
      className="rounded-lg bg-green-600 px-8 py-3 text-base font-semibold text-white shadow-lg transition hover:bg-green-700 focus:outline-none focus:ring-4 focus:ring-green-300"
    >
      Explore More →
    </button>
  </Link>
</div>
  :
<div>
<Link to='/login'>
      <button
      type="button"
      className="rounded-lg bg-green-600 px-8 py-3 text-base font-semibold text-white shadow-lg transition hover:bg-green-700 focus:outline-none focus:ring-4 focus:ring-green-300"
    >
      Explore More →
    </button>
</Link>
</div>
}

  </div>
</div>


<section className="px-6 py-12">

  <h1 className="mb-10 text-center text-3xl font-bold text-green-800">
    Our Feature
  </h1>

  <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 px-4 sm:grid-cols-2 lg:grid-cols-2">

    <div className="flex flex-col items-center justify-center gap-4 rounded-xl bg-green-100 p-10 text-center font-semibold text-green-800 shadow-md transition hover:-translate-y-1 hover:shadow-lg">
      <FaRecycle className="text-5xl" />
      <h2 className="text-xl">Recycle and Earn</h2>
    </div>

    <div className="flex flex-col items-center justify-center gap-4 rounded-xl bg-green-100 p-10 text-center font-semibold text-green-800 shadow-md transition hover:-translate-y-1 hover:shadow-lg">
      <CiTrophy className="text-5xl" />
      <h2 className="text-xl">Eco Challenges</h2>
    </div>

    <div className="flex flex-col items-center justify-center gap-4 rounded-xl bg-green-100 p-10 text-center font-semibold text-green-800 shadow-md transition hover:-translate-y-1 hover:shadow-lg">
      <FaTree className="text-5xl" />
      <h2 className="text-xl">Track impact</h2>
    </div>

    <div className="flex flex-col items-center justify-center gap-4 rounded-xl bg-green-100 p-10 text-center font-semibold text-green-800 shadow-md transition hover:-translate-y-1 hover:shadow-lg">
      <BsGiftFill
 className="text-5xl" />
      <h2 className="text-xl">Get Rewards</h2>
    </div>

  </div>
</section>


<section className="bg-green-50 px-6 py-16 dark:bg-gray-900">

  <div className="mx-auto max-w-7xl">

    <div className="mb-12 text-center">
      <h1 className="text-3xl font-extrabold tracking-wide text-green-800 dark:text-green-400 md:text-4xl">
        ABOUT US
      </h1>
      <div className="mx-auto mt-3 h-1 w-20 rounded-full bg-green-500"></div>
      <p className="mt-4 text-gray-600 dark:text-gray-400">
        Together, let's make our planet greener and healthier.
      </p>
    </div>

    <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">

      {/* About Content */}
      <div className="space-y-6">

        <h2 className="text-2xl font-bold leading-snug text-green-800 dark:text-green-400 md:text-3xl">
          Small Actions Today, A Greener Tomorrow.
        </h2>

        <p className="text-justify text-base leading-8 text-gray-700 dark:text-gray-300">
          GreenPoints is an eco-friendly platform that encourages people to
          adopt sustainable habits and protect the environment. Users can
          earn GreenPoints by recycling plastic, paper, and other waste,
          using public transport, and participating in environmental activities.
        </p>

        <p className="text-justify text-base leading-8 text-gray-700 dark:text-gray-300">
          Our goal is to make environmental protection simple, enjoyable,
          and rewarding. Through challenges, rewards, and community
          participation, we inspire people to reduce waste, save resources,
          and create a greener future.
        </p>

      </div>

      {/* About Image */}
      <div className="relative">
        <div className="absolute -bottom-4 -right-4 h-full w-full rounded-2xl bg-green-200 dark:bg-green-900"></div>

        <img
          src="https://i.pinimg.com/originals/08/cd/fc/08cdfc97762d2b0e491b3cd56b42563e.jpg"
          alt="Green environment and sustainability"
          className="relative h-[350px] w-full rounded-2xl object-cover shadow-xl md:h-[420px]"
        />
      </div>

    </div>
  </div>
</section>


<section>
    <div className="mx-auto max-w-7xl">

      <div className="mb-12 text-center">
      <h1 className="text-3xl font-extrabold tracking-wide text-green-800 dark:text-green-400 md:text-4xl">
        What our Eco Warriors says 
      </h1>
    </div>
<div className="flex flex-row gap-6 m-2 px-4 py-8">

  <Card className="w-full max-w-md rounded-xl border border-gray-200 bg-white shadow-md transition hover:shadow-lg dark:border-gray-700 dark:bg-gray-800">

    {/* Google Logo
    <div className="mb-4 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <img
          src="https://www.google.com/favicon.ico"
          alt="Google"
          className="h-7 w-7"
        />
        <span className="text-lg font-semibold text-gray-700 dark:text-white">
          Google Review
        </span>
      </div>

      <span className="text-sm text-gray-400">G</span>
    </div> */}

    {/* Stars */}
    <div className="mb-3 flex items-center gap-1 text-yellow-400">
      <FaStar />
      <FaStar />
      <FaStar />
      <FaStar />
      <FaStar />
      {/* <span className="ml-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
        5.0
      </span> */}
    </div>

    {/* User Details */}
    <div className="mb-3 flex items-center gap-3">
      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-green-100 text-lg font-bold text-green-700">
        A
      </div>

      <div>
        <h5 className="font-bold text-gray-900 dark:text-white">
          Ananya
        </h5>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          GreenPoints User
        </p>
      </div>
    </div>

    {/* Review */}
    <p className="text-sm leading-7 text-gray-700 dark:text-gray-300">
      "GreenPoints motivated me to recycle plastic regularly. I love earning
      points while helping the environment."
    </p>

  </Card>

{/* user 2 */}
  <Card className="w-full max-w-md rounded-xl border border-gray-200 bg-white shadow-md transition hover:shadow-lg dark:border-gray-700 dark:bg-gray-800">

    {/* Google Logo
    <div className="mb-4 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <img
          src="https://www.google.com/favicon.ico"
          alt="Google"
          className="h-7 w-7"
        />
        <span className="text-lg font-semibold text-gray-700 dark:text-white">
          Google Review
        </span>
      </div>

      <span className="text-sm text-gray-400">G</span>
    </div> */}

    {/* Stars */}
    <div className="mb-3 flex items-center gap-1 text-yellow-400">
      <FaStar />
      <FaStar />
      <FaStar />
      <FaStar />
      <FaStar />
      {/* <span className="ml-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
        5.0
      </span> */}
    </div>

    {/* User Details */}
    <div className="mb-3 flex items-center gap-3">
      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-green-100 text-lg font-bold text-green-700">
        R
      </div>

      <div>
        <h5 className="font-bold text-gray-900 dark:text-white">
          Rahul
        </h5>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          GreenPoints User
        </p>
      </div>
    </div>

    {/* Review */}
    <p className="text-sm leading-7 text-gray-700 dark:text-gray-300">
      "The eco challenges make protecting the environment fun. I enjoy competing with my friends and tracking my progress."
    </p>

  </Card>

   {/* user 3 */}

  <Card className="w-full max-w-md rounded-xl border border-gray-200 bg-white shadow-md transition hover:shadow-lg dark:border-gray-700 dark:bg-gray-800">

    {/* Google Logo
    <div className="mb-4 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <img
          src="https://www.google.com/favicon.ico"
          alt="Google"
          className="h-7 w-7"
        />
        <span className="text-lg font-semibold text-gray-700 dark:text-white">
          Google Review
        </span>
      </div>

      <span className="text-sm text-gray-400">G</span>
    </div> */}

    {/* Stars */}
    <div className="mb-3 flex items-center gap-1 text-yellow-400">
      <FaStar />
      <FaStar />
      <FaStar />
      <FaStar />
      <FaStar />
      {/* <span className="ml-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
        5.0
      </span> */}
    </div>

    {/* User Details */}
    <div className="mb-3 flex items-center gap-3">
      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-green-100 text-lg font-bold text-green-700">
        M
      </div>

      <div>
        <h5 className="font-bold text-gray-900 dark:text-white">
          Meera
        </h5>
        <p className="text-xs text-gray-500 dark:text-gray-400">
        student
        </p>
      </div>
    </div>

    {/* Review */}
    <p className="text-sm leading-7 text-gray-700 dark:text-gray-300">
"I can see how my small daily actions make a difference. GreenPoints encourages me to live more sustainably."
    </p>

  </Card>

</div>

    </div>
</section>

<section className="mx-6 my-8 bg-green-800 px-6 py-6 text-center rounded-xl">

  <h2 className="mb-3 text-2xl font-bold text-white">
    Become an Eco Warrior!
  </h2>

  <p className="mb-4 text-lg text-green-100">
    Start your green journey today.
  </p>

  <button className="rounded-full bg-green-600 px-6 py-2 font-semibold text-white transition hover:bg-green-500">
    Join GreenPoints
  </button>

</section>

    </div>
  )
}
