import Link from "next/link";
import clientPromise from "../../lib/mongodb";
import { notFound } from "next/navigation";
export default async function Handle({ params }) {
  const { handle } = await params;
  const client = await clientPromise;
  const db = client.db("linknest");
  const collection = db.collection("links");
    const item = await collection.findOne({ handle: handle });

if (!item) {
    return notFound();
}

// const item ={
// //   _id: ObjectId('6ac99e4fd223ad811d23489c'),
//   handle: 'hulk',
//   links: [
//     {
//       linkText: 'hulk',
//       link: 'https://www.google.com/search?sca_esv=f63cda19340afddb&rlz=1C1CHBD_enIN1123IN1125&sxsrf=APpeQnscY8CcHz_FXeJUQ6MhuNi7F1Jlog:1791597640221&udm=2&fbs=ABfTbFVyMZGZf1hfvX9uKjN_-G8c4u0nXx4bEIpwm1lnNH832SMIiTl3t-JZ4hGJOxPbHYQR84vEJkyW62ul7Q3Bkhu9lnQJN2b4NlD2btUk2oQl-hrdHCOE8CWo7Uu6urYAASr1uYogdSQNwG_i4fRT8nDAsSq8KA300OK1U1Kvfe_QFJ43kW845aMUbn1whIQoiUsTwuTF5VeoPXyjVKEfTAG4Ngnjpw&q=hulk+pics&sa=X&ved=2ahUKEwjuxLOnra6XAxWMleEIHY4kGSMQtKgLegQIExAB&biw=1366&bih=641&dpr=1#sv=CAMSUxoyKhBlLThFME5KUWlVSDRUcmVNMg44RTBOSlFpVUg0VHJlTToOXzBXYklOT25DT1ctSk0gBCoXCgFzEhBlLThFME5KUWlVSDRUcmVNGAEwAVACGAcg_OnOqQRKCBACGAEgAigB'
//     },
//     {
//       linkText: 'thor',
//       link: 'https://www.google.com/search?q=thor++pics&sca_esv=f63cda19340afddb&rlz=1C1CHBD_enIN1123IN1125&udm=2&biw=1366&bih=641&sxsrf=APpeQnt-W4RaqLJA-ZwmQ5QPtccQRa_I8Q%3A1791597648461&ei=UJzJavbeG_CihvcPrdD14Ag&ved=2ahUKEwj2xqqrra6XAxVwkeEIHS1oHYwQ4dUDegQIBhAN&uact=5&oq=thor++pics&gs_lp=Egtnd3Mtd2l6LWltZyIKdGhvciAgcGljczIHECMYyQIYJzIGEAAYBxgeMgYQABgHGB4yBhAAGAcYHjIGEAAYBxgeMgYQABgHGB4yBhAAGAcYHjIFEAAYgAQyBhAAGAcYHjIFEAAYgARIuRpQ3xNY9RNwAXgAkAEAmAHRBqAB0QaqAQM2LTG4AQPIAQD4AQGYAgGgArQJmAMAiAYBkgcDNy0xoAevBLIHALgHAMIHAzktMcgHsQmACAE&sclient=gws-wiz-img'
//     }
//   ],
//   picture: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPFVhXfTP6tvZl-QFYF2Dp-AeNHurCRva8_dsKLVP0WQ&s=10'
// }
  return (
     <div className="h-screen w-screeen flex justify-center items-center bg-slate-400 text-black">
        <div className="w-[40vw] h-[90vh] mt-10 rounded-3xl bg-slate-100 flex flex-col justify-center items-center p-5">
            <div className="profilesection w-full h-[45%] relative flex flex-col justify-center items-center  ">
              <Link href={"/"}>
                <button className="absolute top-2 right-2 cursor-pointer text-xl">X</button>
              </Link>
                <Link href={"/"}>
                <img className="absolute top-2 left-2 w-8 h-8" src="/logo.png" alt="" />
                </Link>
                    <img className="w-24 h-24 object-cover rounded-full center border border-slate-700 " src={item.picture} alt="" />
                    <h1 className="text-2xl mt-4">@{item.handle}</h1>
                    <p className="text-slate-600 w-[80%] mt-2">{item.bio}</p>
            </div>

            <div className="linksection w-full h-[55%] p-5 overflow-y-auto scrollbar-hide flex flex-col gap-5">
                {item.links.map((link, index) => (
                    <Link key={index} className="flex flex-col gap-2" href={link.link} target="_blank">
                        <div className="card flex flex-col text-xl capitalize justify-center items-center gap-2 p-2 rounded-xl bg-slate-100 shadow-md hover:bg-slate-200 active:bg-slate-300 cursor-pointer">
                            {link.linkText}
                        </div>
                    </Link>
                ))}
            </div>
        </div>
     </div>
  );
}
