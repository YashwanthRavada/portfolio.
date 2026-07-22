import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Contact() {

  return (

<section
id="contact"
className="py-28 bg-slate-900 text-white px-8"
>

<div className="max-w-5xl mx-auto text-center">

<h2 className="text-5xl font-black text-cyan-400">

Contact

</h2>

<p className="text-gray-400 mt-8">

Let's build something amazing together.

</p>

<div className="flex justify-center gap-8 mt-10 text-4xl">

<a href="https://github.com/YashwanthRavada">
<FaGithub/>
</a>

<a href="https://www.linkedin.com/in/yashwanthravada/">
<FaLinkedin/>
</a>

<a href="mailto:yashwanthravada1@gmail.com">
<FaEnvelope/>
</a>

</div>

</div>

</section>

);

}