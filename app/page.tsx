import Link from "next/link"
import MaxWidthWrapper from "./components/MaxWidthWrapper"


function page() {
  return (
    <>
    <MaxWidthWrapper className="mb-8 mt-28 sm:mt-40 flex justifiy-center items-center text-center flex-col ">
     <div className="mx-auto mb-4 flex max-w-fit items-center justify-center space-x-2 overflow-hidden rounded-full border border-gray-200 bg-white px-7 py-2 shadow-md backdrop-blur transition-all hover:border-gray-300 hover:bg-white/50 ">
    <p className="text-sm font-semibold text-gray-700">
            Quill is now public!
    </p>
      </div> 
      <h1 className="mx-w-4xl text-5xl md:text-6xl lg:text-7xl font-bold">
        Chat with your{' '}
        <span className="text-blue-600">Doucment</span>
        {' '}in second.
      </h1>
      <p className="mt-5 max-w-prose text-zinc-700 sm:text-lg">
          Quill allows you to have conversations with any
          PDF document. Simply upload your file and start
          asking questions right away.
      </p>
      <Link href={"/dashbord"} className="">
             Get started{' '}
      </Link>
    </MaxWidthWrapper>
    </>
  )
}

export default page
