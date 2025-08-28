import Image from "next/image";
import Link from "next/link";

import logo from "../../public/images/logo.png";
import maintain from "../../public/images/maintain.jpg";

export default async function Home() {
  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-center gap-8 bg-gray-100 px-64 py-12">
      <div className="w-full p-4 rounded-lg bg-white border border-amber-400 flex items-center justify-start gap-4">
        <Image src={logo} alt="logo" />
        <h1 className="text-2xl">آکادمی ویونا - ارائه دهنده خدمات آموزشی</h1>
      </div>
      <div className="w-full p-4 rounded-lg bg-white border border-rose-400 flex items-center gap-4 px-12">
        <Image src={maintain} alt="main" width={750} height={400} />
        <div className="flex flex-col items-start justify-center gap-3">
          <h2 className="text-xl font-bold">به زودی بر میگردیم!</h2>
          <p>
            ما ویونا رو راه اندازی کردیم تا قدمی هر چند کوچک در ارائه آموزش های
            با کیفیت و همچنین عدالت آموزشی برداریم. پس از مدت کوتاهی، دوباره در
            خدمت جامعه دانشجویان و مدرسین خواهیم بود.
          </p>
        </div>
      </div>
      <div className="w-full p-4 rounded-lg bg-white border border-amber-400 flex items-center justify-start gap-4">
        <Link
          referrerPolicy="origin"
          target="_blank"
          href="https://trustseal.enamad.ir/?id=496439&Code=xGmzqJ3Otd48QXVZwQT9whim3qctwbAl"
        >
          <Image
            referrerPolicy="origin"
            src="https://trustseal.enamad.ir/logo.aspx?id=496439&Code=xGmzqJ3Otd48QXVZwQT9whim3qctwbAl"
            alt=""
            className="cursor-pointer"
            id="xGmzqJ3Otd48QXVZwQT9whim3qctwbAl"
            width={100}
            height={100}
          />
        </Link>
      </div>
    </div>
  );
}
