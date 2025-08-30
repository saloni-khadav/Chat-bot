// import { useEffect, useState, useRef } from 'react'

// import './App.css'
// import { url } from './constants';
// import Answer from './components/Answers';

// function App() {
//   const [question, setQuestion] = useState('');
//   const [result, setResult] = useState([]);
//   const [recentHistory, setRecentHistory] = useState(JSON.parse(localStorage.getItem('history')));
//   const [selectedHistory, setSelectedHistory] = useState('')
//   const scrollToAns = useRef();
//   const [Loader, setLoader] = useState(false);


//   const payload = {
//     "contents": [
//       {
//         "parts": [
//           {
//             "text": question
//           }
//         ]
//       }
//     ]
//   }


//   const askQuestion = async () => {
//     if (!question && !selectedHistory) {
//       return false
//     }
//     if (question) {
//       if (localStorage.getItem('history')) {
//         let history = JSON.parse(localStorage.getItem('history'))
//         history = [question, ...history]
//         localStorage.setItem('history', JSON.stringify(history))
//         setRecentHistory(history)
//       } else {
//         localStorage.setItem('history', JSON.stringify([question]))
//         setRecentHistory([question])
//       }
//     }
//     const payloadData = question ? question : selectedHistory
//     const payload = {
//       "contents": [
//         {
//           "parts": [
//             {
//               "text": payloadData
//             }
//           ]
//         }
//       ]
//     }

//     setLoader(true);


//     let response = await fetch(url, {
//       method: "POST",
//       body: JSON.stringify(payload)
//     })
//     response = await response.json();
//     let dataString = response.candidates[0].content.parts[0].text;
//     dataString = dataString.split("* ")
//     dataString = dataString.map((item) => item.trim())
//     setResult([...result, { type: 'q', text: question ? question : selectedHistory }, { type: 'a', text: dataString }]);
//     setQuestion('')

//     setTimeout(() => {
//       scrollToAns.current.scrollTop = scrollToAns.current.scrollHeight;

//     }, 500);
//     setLoader(false);
//   }


//   console.log(result)
//   const clearHistory = () => {
//     localStorage.clear()
//     setRecentHistory([])
//   }
//   const isEnter = (event) => {
//     if (event.key == 'Enter') {
//       askQuestion();
//     }
//   }
//   useEffect(() => {
//     askQuestion();
//   }, [selectedHistory])


//   const [darkMode,setDarkMode]=useState('dark');
//   useEffect(()=>{
//       if(darkMode=='dark'){
//         document.documentElement.classList.add('dark')
//       }else{
//         document.documentElement.classList.remove('dark')
//       }
//   },[darkMode])

//   return (
//     <div className={darkMode=='dark'?'dark':'light'}>
//     <div className='grid grid-cols-5 h-screen text-center'>
//       <select onChange={(event)=>setDarkMode(event.target.value)} className='fixed text-white w-m  rounded-3xl bg-gradient-to-r ml-4 from-pink-600 to-violet-600 border-style-none bottom-8 p-5'>
//         <option value="dark">Dark Mode</option>
//         <option value="light">Light Mode</option>
//       </select>



//       <div className='col-span-1 dark:bg-zinc-800 bg-gray-300 pt-3 '>
//         <h1 className='text-3xl text-white flex text-center justify-center'>
//           <span>Recent Search</span>
//           <button onClick={clearHistory} className='cursor-pointer'><svg xmlns="http://www.w3.org/2000/svg" height="35px" viewBox="0 -960 960 960" width="35px" fill="#e3e3e3"><path d="M312-144q-29.7 0-50.85-21.15Q240-186.3 240-216v-480h-48v-72h192v-48h192v48h192v72h-48v479.57Q720-186 698.85-165T648-144H312Zm336-552H312v480h336v-480ZM384-288h72v-336h-72v336Zm120 0h72v-336h-72v336ZM312-696v480-480Z" /></svg></button>
//         </h1>
//         <ul className='text-left text-2xl overflow-auto  mt-4'>
//           {
//             recentHistory && recentHistory.map((item) => (
//               <li onClick={() => setSelectedHistory(item)} className='p-1 pl-5 px-5 truncate dark:text-zinc-400 text-zinc-800 cursor-pointer dark:hover:bg-zinc-700 dark:hover:text-zinc-200 hover:bg-gray-400 hover:text-zinc-800 '>
//                 {item}
//               </li>
//             ))
//           }
//         </ul>

//       </div>
//       <div className='col-span-4  p-10'>
//         <h className='text-4xl bg-clip-text text-transparent bg-gradient-to-r from-pink-700 to-violet-700'
//         > Hello User, Ask me Anything</h>
//         {
//           Loader ? <div role="status">
//             <svg aria-hidden="true" class="inline mt-8 w-8 h-8 text-gray-200 animate-spin dark:text-gray-600 fill-purple-600" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
//               <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor" />
//               <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill" />
//             </svg>
//             <span class="sr-only">Loading...</span>
//           </div> : null
//         }

//         <div ref={scrollToAns} className='container h-110 overflow-auto  '>

//           <div className='dark:text-zinc-300 text-2xl text-zinc-800'>
//             <ul>
//               {

//                 result.map((item, index) => (
//                   <div key={index + Math.random()} className={item.type == 'q' ? 'flex justify-end' : ''}>
//                     {
//                       item.type === 'q'
//                         ? (
//                           <li className='text-right p-1 border-8 dark:bg-zinc-700 dark:border-zinc-700 bg-gray-300 border-gray-300 rounded-tl-3xl rounded-br-3xl rounded-bl-3xl w-fit'>
//                             <Answer ans={item.text} totalResult={1} index={index} type={item.type} />
//                           </li>
//                         )
//                         : item.text.map((ansItem, ansIndex) => (
//                           <li key={`ans-${index}-${ansIndex}`} className='text-left p-1'>
//                             <Answer ans={ansItem} totalResult={item.text.length} type={item.type} index={ansIndex} />
//                           </li>
//                         ))
//                     }
//                   </div>
//                 ))


//               } </ul>

//           </div>


//         </div>
//         <div className='dark:bg-zinc-800 bg-gray-300 p-1 pr-5 w-1/2 dark:text-white text-zinc-800 m-auto rounded-4xl border dark:border-zinc-600 border-gray-400 mt-35  flex h-16'>
//           <input type='text' value={question}
//             onKeyDown={isEnter}
//             onChange={(event) => setQuestion(event.target.value)} className='w-full h-full outline-none  p-3' placeholder='Ask me anything' />
//           <button onClick={askQuestion}>Ask</button>
//         </div>
//       </div>
//     </div>
//     </div>
//   )
// }

// export default App










// import { useEffect, useState, useRef } from 'react';
// import './App.css';
// import { url } from './constants';
// import Answer from './components/Answers';
// import { FaStar } from "react-icons/fa6";
// import { FaRegStar } from "react-icons/fa";
// import { MdPushPin } from "react-icons/md";
// import { RiUnpinFill } from "react-icons/ri";
// import { MdDeleteForever } from "react-icons/md";
// import { FaSearch } from "react-icons/fa";
// import { RiChatSearchLine } from "react-icons/ri";

// function App() {
//   const [question, setQuestion] = useState('');
//   const [result, setResult] = useState([]);
//   const [selectedHistory, setSelectedHistory] = useState('');
//   const [searchFilter, setSearchFilter] = useState('');
//   const scrollToAns = useRef();
//   const [Loader, setLoader] = useState(false);
//   const [darkMode, setDarkMode] = useState('dark');
//   const [isSidebarOpen, setIsSidebarOpen] = useState(true);

//   const [recentHistory, setRecentHistory] = useState(
//     JSON.parse(localStorage.getItem('history'))?.map((q) => ({ text: q, pinned: false, favorite: false })) || []
//   );

//   const filteredHistory = recentHistory
//     .filter((item) => item.text.toLowerCase().includes(searchFilter.toLowerCase()))
//     .sort((a, b) => b.pinned - a.pinned);

//   const askQuestion = async () => {
//     const payloadData = question || selectedHistory;
//     if (!payloadData) return;

//     if (question) {
//       let history = [...recentHistory];
//       history = [{ text: question, pinned: false, favorite: false }, ...history.filter(q => q.text !== question)].slice(0, 15);
//       setRecentHistory(history);
//       localStorage.setItem('history', JSON.stringify(history.map(i => i.text)));
//     }

//     const payload = {
//       contents: [{ parts: [{ text: payloadData }] }]
//     };

//     setLoader(true);
//     let response = await fetch(url, {
//       method: 'POST',
//       body: JSON.stringify(payload)
//     });

//     response = await response.json();
//     let dataString = response.candidates[0].content.parts[0].text;
//     dataString = dataString.split('* ').map(item => item.trim());

//     setResult([
//       ...result,
//       { type: 'q', text: payloadData },
//       { type: 'a', text: dataString }
//     ]);

//     setQuestion('');
//     setTimeout(() => {
//       scrollToAns.current.scrollTop = scrollToAns.current.scrollHeight;
//     }, 500);
//     setLoader(false);
//   };

//   const clearHistory = () => {
//     if (window.confirm('Clear all recent history?')) {
//       localStorage.clear();
//       setRecentHistory([]);
//     }
//   };

//   const deleteSingle = (index) => {
//     const updated = [...recentHistory];
//     updated.splice(index, 1);
//     setRecentHistory(updated);
//     localStorage.setItem('history', JSON.stringify(updated.map(i => i.text)));
//   };

//   const togglePin = (index) => {
//     const updated = [...recentHistory];
//     updated[index].pinned = !updated[index].pinned;
//     setRecentHistory(updated);
//   };

//   const toggleFavorite = (index) => {
//     const updated = [...recentHistory];
//     updated[index].favorite = !updated[index].favorite;
//     setRecentHistory(updated);
//   };

//   const isEnter = (e) => {
//     if (e.key === 'Enter') askQuestion();
//   };

//   useEffect(() => {
//     askQuestion();
//   }, [selectedHistory]);

//   useEffect(() => {
//     if (darkMode === 'dark') {
//       document.documentElement.classList.add('dark');
//     } else {
//       document.documentElement.classList.remove('dark');
//     }
//   }, [darkMode]);

//   return (
//     <div className={darkMode === 'dark' ? 'dark' : 'light'}>
//       <div className='flex   h-screen overflow-hidden'>
//         <div className={` demo-class transition-all duration-300 ease-in-out dark:bg-zinc-800  p-4 w-72 shadow-xl/15 z-10 fixed md:relative h-full flex flex-col justify-between ${
//           isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
//         }`}>
//           <div>
//             <div className="flex justify-between  items-center mb-4 text-zinc-800 text-xl">
//               <div className="flex dark:text-white items-center font-semibold gap-2">
//                 <span>🕓</span>
//                 <span>Recent</span>
//               </div>
//               <span className="bg-purple-400 px-2 py-0.5 rounded-full text-sm">{recentHistory.length}</span>
//             </div>
//             <input
//               type="text"
//               placeholder="Search history..."
//               onChange={(e) => setSearchFilter(e.target.value)}
//               className="mb-3 w-full p-2  font-semibold rounded bg-gray-300 text-zinc-800 placeholder-gray-800 dark:placeholder-gray-200 dark:bg-gradient-to-r from-pink-600 to-violet-600 outline-none"
//             />
//             <ul className="overflow-y-auto max-h-[60vh] text-left text-lg pr-1">
//               {filteredHistory.map((item, idx) => (
//                 <li
//                   key={idx}
//                   className="group flex items-center justify-between truncate px-3 py-2 rounded   dark:text-zinc-300 text-zinc-800 hover:bg-zinc-300 dark:hover:bg-zinc-600 transition cursor-pointer"
//                 >

//                   <div
//   onClick={() => setSelectedHistory(item.text)}
//   title={item.text}
//   className="flex items-center gap-2 truncate flex-1"
// >
//   <span className="flex-shrink-0 text-xl text-purple-500 dark:text-purple-300">
//     {item.pinned ? <RiUnpinFill /> : item.favorite ? <FaStar /> : <RiChatSearchLine />}
//   </span>
//   <span className="truncate">{item.text}</span>
// </div>
// <div className="flex gap-2 items-center flex-shrink-0 opacity-0 group-hover:opacity-100 transition">
//   <button onClick={() => toggleFavorite(idx)} title="Favorite" className="text-lg dark:text-gray-100 hover:scale-110 transition"><FaRegStar /></button>
//   <button onClick={() => togglePin(idx)} title="Pin/unpin" className="text-lg dark:text-gray-100 hover:scale-110 transition"><MdPushPin /></button>
//   <button onClick={() => deleteSingle(idx)} title="Delete" className="text-lg dark:text-gray-100 hover:scale-110 transition"><MdDeleteForever /></button>
// </div>

//                 </li>
//               ))}
//             </ul>
//             <button
//               onClick={clearHistory}
//               className="mt-4 w-full dark:text-white font-semibold bg-gray-300 text-zinc-800 py-2 rounded hover:bg-gray-400 hover:text-white dark:bg-gradient-to-r from-pink-600 to-violet-600 transition"
//             >
//               Clear All
//             </button>
//           </div>
//           <div className="mt-4">
//             <select
//               onChange={(e) => setDarkMode(e.target.value)}
//               value={darkMode}
//               className="w-full mt-4 border-none rounded bg-gradient-to-r from-pink-600 to-violet-600 text-white px-4 py-2"
//             >
//               <option className='bg-white text-black !hover:bg-white hover:text-black' value="dark">Dark Mode</option>
//               <option className='bg-white text-black  !hover:bg-white hover:text-black' value="light">Light Mode</option>
//             </select>
//           </div>
//         </div>

//         <div className={`flex-1 ml-12 transition-all duration-300`}>
//           <div className="flex justify-between p-4">
//             <button
//               onClick={() => setIsSidebarOpen(!isSidebarOpen)}
//               className="md:hidden text-2xl bg-purple-600 text-white px-4 py-1 rounded-full hover:bg-purple-700 transition"
//             >
//               {isSidebarOpen ? '✖' : '☰'}
//             </button>
//           </div>

//           <h1 className='text-5xl bg-clip-text  text-transparent bg-gradient-to-r from-pink-700 to-violet-700 h-25'>
//             Hello User, Ask me Anything
//           </h1>

//           {Loader && (
//             <div className="flex justify-center  mb-5">
//               <svg className="  animate-spin h-10 w-10 text-purple-600" viewBox="0 0 24 24">
//                 <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
//                 <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
//               </svg>
//             </div>
//           )}

//           <div ref={scrollToAns} className="shadow-lg overflow-y-auto h-[60vh] px-6 mb-5 dark:text-zinc-300 text-zinc-800">
//             <ul>
//               {result.map((item, index) => (
//                 <div key={index + Math.random()} className={item.type === 'q' ? 'flex justify-end' : ''}>
//                   {item.type === 'q' ? (
//                     <li className='text-right p-1 border-8 dark:bg-zinc-700 dark:border-zinc-700 bg-gray-300 border-gray-300 rounded-tl-4xl mr-20 rounded-br-4xl rounded-bl-4xl w-fit'>
//                       <Answer ans={item.text} totalResult={1} index={index} type={item.type} />
//                     </li>
//                   ) : (
//                     item.text.map((ansItem, ansIndex) => (
//                       <li key={`ans-${index}-${ansIndex}`} className='text-left p-1 mb-2 mr-12'>
//                         <Answer ans={ansItem} totalResult={item.text.length} type={item.type} index={ansIndex} />
//                       </li>
//                     ))
//                   )}
//                 </div>
//               ))}
//             </ul>
//           </div>


//           <div className='dark:bg-zinc-800 bg-gray-300 p-1 font-semibold  md:w-1/2 dark:text-white text-zinc-800 m-auto rounded-4xl border mt-15 dark:border-zinc-600 border-gray-400   flex h-16'>         
//             <input type='text' value={question}
//             onKeyDown={isEnter}
//             onChange={(event) => setQuestion(event.target.value)} className='w-full h-full outline-none  p-3' placeholder='Ask me anything' />        
//                <button className='bg-purple-600 hover:bg-purple-700 text-white rounded-3xl  h-full px-4 h-12 w-auto transition' onClick={askQuestion}>Ask</button>
//         </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default App;






// import { useEffect, useState, useRef } from 'react';
// import './App.css';
// import { url } from './constants';
// import Answer from './components/Answers';
// import { FaStar } from "react-icons/fa6";
// import { FaRegStar } from "react-icons/fa";
// import { MdPushPin } from "react-icons/md";
// import { RiUnpinFill } from "react-icons/ri";
// import { MdDeleteForever } from "react-icons/md";
// import { RiChatSearchLine } from "react-icons/ri";
// import { HiPaperClip } from "react-icons/hi";

// function App() {
//   const [question, setQuestion] = useState('');
//   const [result, setResult] = useState([]);
//   const [selectedHistory, setSelectedHistory] = useState('');
//   const [searchFilter, setSearchFilter] = useState('');
//   const scrollToAns = useRef();
//   const [Loader, setLoader] = useState(false);
//   const [darkMode, setDarkMode] = useState('dark');
//   const [isSidebarOpen, setIsSidebarOpen] = useState(true);
//   const [uploadedFile, setUploadedFile] = useState(null);

//   const [recentHistory, setRecentHistory] = useState(
//     JSON.parse(localStorage.getItem('history'))?.map((q) => ({ text: q, pinned: false, favorite: false })) || []
//   );

//   const filteredHistory = recentHistory
//     .filter((item) => item.text.toLowerCase().includes(searchFilter.toLowerCase()))
//     .sort((a, b) => b.pinned - a.pinned);

//   const askQuestion = async () => {
//     const payloadData = question || selectedHistory;
//     if (!payloadData) return;

//     let fullQuery = payloadData;
//     if (uploadedFile) {
//       fullQuery += `\n\n[Attached file: ${uploadedFile.name}]`;
//     }

//     if (question) {
//       let history = [...recentHistory];
//       history = [{ text: fullQuery, pinned: false, favorite: false }, ...history.filter(q => q.text !== fullQuery)].slice(0, 15);
//       setRecentHistory(history);
//       localStorage.setItem('history', JSON.stringify(history.map(i => i.text)));
//     }

//     const payload = {
//       contents: [{ parts: [{ text: fullQuery }] }]
//     };

//     setLoader(true);
//     let response = await fetch(url, {
//       method: 'POST',
//       body: JSON.stringify(payload)
//     });

//     response = await response.json();
//     let dataString = response.candidates[0].content.parts[0].text;
//     dataString = dataString.split('* ').map(item => item.trim());

//     setResult([
//       ...result,
//       { type: 'q', text: fullQuery, file: uploadedFile },
//       { type: 'a', text: dataString }
//     ]);

//     setQuestion('');
//     setUploadedFile(null);
//     setTimeout(() => {
//       scrollToAns.current.scrollTop = scrollToAns.current.scrollHeight;
//     }, 500);
//     setLoader(false);
//   };

//   const clearHistory = () => {
//     if (window.confirm('Clear all recent history?')) {
//       localStorage.clear();
//       setRecentHistory([]);
//     }
//   };

//   const deleteSingle = (index) => {
//     const updated = [...recentHistory];
//     updated.splice(index, 1);
//     setRecentHistory(updated);
//     localStorage.setItem('history', JSON.stringify(updated.map(i => i.text)));
//   };

//   const togglePin = (index) => {
//     const updated = [...recentHistory];
//     updated[index].pinned = !updated[index].pinned;
//     setRecentHistory(updated);
//   };

//   const toggleFavorite = (index) => {
//     const updated = [...recentHistory];
//     updated[index].favorite = !updated[index].favorite;
//     setRecentHistory(updated);
//   };

//   const isEnter = (e) => {
//     if (e.key === 'Enter') askQuestion();
//   };

//   useEffect(() => {
//     askQuestion();
//   }, [selectedHistory]);

//   useEffect(() => {
//     if (darkMode === 'dark') {
//       document.documentElement.classList.add('dark');
//     } else {
//       document.documentElement.classList.remove('dark');
//     }
//   }, [darkMode]);

//   return (
//     <div className={darkMode === 'dark' ? 'dark' : 'light'}>
//       <div className='flex h-screen overflow-hidden'>

//         <div className={`transition-all duration-300 ease-in-out dark:bg-zinc-800 p-4 w-72 shadow-xl/15 z-10 fixed md:relative h-full flex flex-col justify-between ${
//           isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
//         }`}>
//           <div>
//             <div className="flex justify-between items-center mb-4 text-zinc-800 text-xl">
//               <div className="flex dark:text-white items-center font-semibold gap-2">
//                 <span>🕓</span>
//                 <span>Recent</span>
//               </div>
//               <span className="bg-purple-400 px-2 py-0.5 rounded-full text-sm">{recentHistory.length}</span>
//             </div>
//             <input
//               type="text"
//               placeholder="Search history..."
//               onChange={(e) => setSearchFilter(e.target.value)}
//               className="mb-3 w-full p-2 font-semibold rounded bg-gray-300 text-zinc-800 placeholder-gray-800 dark:placeholder-gray-200 dark:bg-gradient-to-r from-pink-600 to-violet-600 outline-none"
//             />
//             <ul className="overflow-y-auto max-h-[60vh] text-left text-lg pr-1">
//               {filteredHistory.map((item, idx) => (
//                 <li
//                   key={idx}
//                   className="group flex items-center justify-between truncate px-3 py-2 rounded dark:text-zinc-300 text-zinc-800 hover:bg-zinc-300 dark:hover:bg-zinc-600 transition cursor-pointer"
//                 >
//                   <div
//                     onClick={() => setSelectedHistory(item.text)}
//                     title={item.text}
//                     className="flex items-center gap-2 truncate flex-1"
//                   >
//                     <span className="flex-shrink-0 text-xl text-purple-500 dark:text-purple-300">
//                       {item.pinned ? <RiUnpinFill /> : item.favorite ? <FaStar /> : <RiChatSearchLine />}
//                     </span>
//                     <span className="truncate">{item.text}</span>
//                   </div>
//                   <div className="flex gap-2 items-center flex-shrink-0 opacity-0 group-hover:opacity-100 transition">
//                     <button onClick={() => toggleFavorite(idx)} title="Favorite" className="text-lg dark:text-gray-100 hover:scale-110 transition"><FaRegStar /></button>
//                     <button onClick={() => togglePin(idx)} title="Pin/unpin" className="text-lg dark:text-gray-100 hover:scale-110 transition"><MdPushPin /></button>
//                     <button onClick={() => deleteSingle(idx)} title="Delete" className="text-lg dark:text-gray-100 hover:scale-110 transition"><MdDeleteForever /></button>
//                   </div>
//                 </li>
//               ))}
//             </ul>
//             <button
//               onClick={clearHistory}
//               className="mt-4 w-full dark:text-white font-semibold bg-gray-300 text-zinc-800 py-2 rounded hover:bg-gray-400 hover:text-white dark:bg-gradient-to-r from-pink-600 to-violet-600 transition"
//             >
//               Clear All
//             </button>
//           </div>
//           <div className="mt-4">
//             <select
//               onChange={(e) => setDarkMode(e.target.value)}
//               value={darkMode}
//               className="w-full mt-4 border-none rounded bg-gradient-to-r from-pink-600 to-violet-600 text-white px-4 py-2"
//             >
//               <option className='bg-white text-black' value="dark">Dark Mode</option>
//               <option className='bg-white text-black' value="light">Light Mode</option>
//             </select>
//           </div>
//         </div>


//         <div className={`flex-1 ml-12 transition-all duration-300`}>
//           <div className="flex justify-between p-4">
//             <button
//               onClick={() => setIsSidebarOpen(!isSidebarOpen)}
//               className="md:hidden text-2xl bg-purple-600 text-white px-4 py-1 rounded-full hover:bg-purple-700 transition"
//             >
//               {isSidebarOpen ? '✖' : '☰'}
//             </button>
//           </div>

//           <h1 className='text-5xl bg-clip-text text-transparent bg-gradient-to-r from-pink-700 to-violet-700 h-25'>
//             Hello User, Ask me Anything
//           </h1>

//           {Loader && (
//             <div className="flex justify-center mb-5">
//               <svg className="animate-spin h-10 w-10 text-purple-600" viewBox="0 0 24 24">
//                 <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
//                 <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
//               </svg>
//             </div>
//           )}

//           <div ref={scrollToAns} className="shadow-lg overflow-y-auto h-[60vh] px-6 mb-5 dark:text-zinc-300 text-zinc-800">
//             <ul>
//               {result.map((item, index) => (
//                 <div key={index + Math.random()} className={item.type === 'q' ? 'flex justify-end' : ''}>
//                   {item.type === 'q' ? (
//                     <li className='text-right p-1 border-8 dark:bg-zinc-700 dark:border-zinc-700 bg-gray-300 border-gray-300 rounded-tl-4xl mr-20 rounded-br-4xl rounded-bl-4xl w-fit'>
//                       <Answer ans={item.text} totalResult={1} index={index} type={item.type} />

//                       {item.file && (
//                         <div className="mt-2 text-left">
//                           {item.file.type.startsWith('image/') ? (
//                             <img
//                               src={URL.createObjectURL(item.file)}
//                               alt="attached"
//                               className="max-h-48 rounded-md mt-2"
//                             />
//                           ) : (
//                             <a
//                               href={URL.createObjectURL(item.file)}
//                               download={item.file.name}
//                               className="underline text-sm text-blue-500 hover:text-blue-700"
//                               target="_blank"
//                               rel="noopener noreferrer"
//                             >
//                               📎 {item.file.name}
//                             </a>
//                           )}
//                         </div>
//                       )}
//                     </li>
//                   ) : (
//                     item.text.map((ansItem, ansIndex) => (
//                       <li key={`ans-${index}-${ansIndex}`} className='text-left p-1 mb-2 mr-12'>
//                         <Answer ans={ansItem} totalResult={item.text.length} type={item.type} index={ansIndex} />
//                       </li>
//                     ))
//                   )}
//                 </div>
//               ))}
//             </ul>
//           </div>


//           <div className='dark:bg-zinc-800 bg-gray-300 p-1 font-semibold md:w-1/2 dark:text-white text-zinc-800 m-auto rounded-4xl border mt-15 dark:border-zinc-600 border-gray-400 flex h-16 gap-2 items-center'>
//             <label className="cursor-pointer px-3 text-xl hover:text-purple-600 transition">
//               <HiPaperClip size={24} />
//               <input
//                 type="file"
//                 onChange={(e) => setUploadedFile(e.target.files[0])}
//                 className="hidden"
//               />
//             </label>

//             <input
//               type='text'
//               value={question}
//               onKeyDown={isEnter}
//               onChange={(event) => setQuestion(event.target.value)}
//               className='w-full h-full outline-none p-3 bg-transparent'
//               placeholder='Ask me anything'
//             />

//             <button
//               className='bg-purple-600 hover:bg-purple-700 text-white rounded-3xl h-full px-4 transition'
//               onClick={askQuestion}
//             >
//               Ask
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default App;

import { useEffect, useState, useRef } from 'react';
import './App.css';
import { url } from './constants';
import Answer from './components/Answers';
import { FaStar } from "react-icons/fa6";
import { FaRegStar } from "react-icons/fa";
import { MdPushPin } from "react-icons/md";
import { RiUnpinFill } from "react-icons/ri";
import { MdDeleteForever } from "react-icons/md";
import { RiChatSearchLine } from "react-icons/ri";
import { HiPaperClip } from "react-icons/hi";

function App() {
  const [question, setQuestion] = useState('');
  const [result, setResult] = useState([]);
  const [selectedHistory, setSelectedHistory] = useState('');
  const [searchFilter, setSearchFilter] = useState('');
  const scrollToAns = useRef();
  const [Loader, setLoader] = useState(false);
  const [darkMode, setDarkMode] = useState('dark');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [uploadedFile, setUploadedFile] = useState(null);

  const [recentHistory, setRecentHistory] = useState(
    JSON.parse(localStorage.getItem('history'))?.map((q) => ({ text: q, pinned: false, favorite: false })) || []
  );

  const filteredHistory = recentHistory
    .filter((item) => item.text.toLowerCase().includes(searchFilter.toLowerCase()))
    .sort((a, b) => b.pinned - a.pinned);

  const askQuestion = async () => {
    const payloadData = question || selectedHistory;
    if (!payloadData) return;

    let fullQuery = payloadData;
    if (uploadedFile) {
      fullQuery += `\n\n[Attached file: ${uploadedFile.name}]`;
    }

    if (question) {
      let history = [...recentHistory];
      history = [{ text: fullQuery, pinned: false, favorite: false }, ...history.filter(q => q.text !== fullQuery)].slice(0, 15);
      setRecentHistory(history);
      localStorage.setItem('history', JSON.stringify(history.map(i => i.text)));
    }

    const payload = {
      contents: [{ parts: [{ text: fullQuery }] }]
    };

    setLoader(true);
    let response = await fetch(url, {
      method: 'POST',
      body: JSON.stringify(payload)
    });

    response = await response.json();
    let dataString = response.candidates[0].content.parts[0].text;
    dataString = dataString.split('* ').map(item => item.trim());

    setResult([
      ...result,
      { type: 'q', text: fullQuery, file: uploadedFile },
      { type: 'a', text: dataString }
    ]);

    setQuestion('');
    setUploadedFile(null);
    setTimeout(() => {
      scrollToAns.current.scrollTop = scrollToAns.current.scrollHeight;
    }, 500);
    setLoader(false);
  };

  const clearHistory = () => {
    if (window.confirm('Clear all recent history?')) {
      localStorage.clear();
      setRecentHistory([]);
    }
  };

  const deleteSingle = (index) => {
    const updated = [...recentHistory];
    updated.splice(index, 1);
    setRecentHistory(updated);
    localStorage.setItem('history', JSON.stringify(updated.map(i => i.text)));
  };

  const togglePin = (index) => {
    const updated = [...recentHistory];
    updated[index].pinned = !updated[index].pinned;
    setRecentHistory(updated);
  };

  const toggleFavorite = (index) => {
    const updated = [...recentHistory];
    updated[index].favorite = !updated[index].favorite;
    setRecentHistory(updated);
  };

  const isEnter = (e) => {
    if (e.key === 'Enter') askQuestion();
  };

  useEffect(() => {
    askQuestion();
  }, [selectedHistory]);

  useEffect(() => {
    if (darkMode === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <div className={darkMode === 'dark' ? 'dark' : 'light'}>
      <div className='flex h-screen overflow-hidden'>

        <div className={`transition-all duration-300 ease-in-out dark:bg-zinc-800 p-4 w-72 shadow-xl/15 z-10 fixed md:relative h-full flex flex-col justify-between ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
          }`}>
          <div>
            <div className="flex justify-between items-center mb-4 text-zinc-800 text-xl">
              <div className="flex dark:text-white items-center font-semibold gap-2">
                <span>🕓</span>
                <span>Recent</span>
              </div>
              <span className="bg-purple-400 px-2 py-0.5 rounded-full text-sm">{recentHistory.length}</span>
            </div>
            <input
              type="text"
              placeholder="Search history..."
              onChange={(e) => setSearchFilter(e.target.value)}
              className="mb-3 w-full p-2 font-semibold rounded bg-gray-300 text-zinc-800 placeholder-gray-800 dark:placeholder-gray-200 dark:bg-gradient-to-r from-pink-600 to-violet-600 outline-none"
            />
            <ul className="overflow-y-auto max-h-[60vh] text-left text-lg pr-1">
              {filteredHistory.map((item, idx) => (
                <li
                  key={idx}
                  className="group flex items-center justify-between truncate px-3 py-2 rounded dark:text-zinc-300 text-zinc-800 hover:bg-zinc-300 dark:hover:bg-zinc-600 transition cursor-pointer"
                >
                  <div
                    onClick={() => setSelectedHistory(item.text)}
                    title={item.text}
                    className="flex items-center gap-2 truncate flex-1"
                  >
                    <span className="flex-shrink-0 text-xl text-purple-500 dark:text-purple-300">
                      {item.pinned ? <RiUnpinFill /> : item.favorite ? <FaStar /> : <RiChatSearchLine />}
                    </span>
                    <span className="truncate">{item.text}</span>
                  </div>
                  <div className="flex gap-2 items-center flex-shrink-0 opacity-0 group-hover:opacity-100 transition">
                    <button onClick={() => toggleFavorite(idx)} title="Favorite" className="text-lg dark:text-gray-100 hover:scale-110 transition"><FaRegStar /></button>
                    <button onClick={() => togglePin(idx)} title="Pin/unpin" className="text-lg dark:text-gray-100 hover:scale-110 transition"><MdPushPin /></button>
                    <button onClick={() => deleteSingle(idx)} title="Delete" className="text-lg dark:text-gray-100 hover:scale-110 transition"><MdDeleteForever /></button>
                  </div>
                </li>
              ))}
            </ul>
            <button
              onClick={clearHistory}
              className="mt-4 w-full dark:text-white font-semibold bg-gray-300 text-zinc-800 py-2 rounded hover:bg-gray-400 hover:text-white dark:bg-gradient-to-r from-pink-600 to-violet-600 transition"
            >
              Clear All
            </button>
          </div>
          <div className="mt-4">
            <select
              onChange={(e) => setDarkMode(e.target.value)}
              value={darkMode}
              className="w-full mt-4 border-none rounded bg-gradient-to-r from-pink-600 to-violet-600 text-white px-4 py-2"
            >
              <option className='bg-white text-black' value="dark">Dark Mode</option>
              <option className='bg-white text-black' value="light">Light Mode</option>
            </select>
          </div>
        </div>


        <div className={`flex-1 ml-12 transition-all duration-300`}>
          <div className="flex justify-between p-4">
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="md:hidden text-2xl bg-purple-600 text-white px-4 py-1 rounded-full hover:bg-purple-700 transition"
            >
              {isSidebarOpen ? '✖' : '☰'}
            </button>
          </div>


          <h1
            className={`text-5xl bg-clip-text text-transparent bg-gradient-to-r from-pink-700 to-violet-700 h-25
               ${result.length === 0 ? 'visible' : 'invisible'
              }`}
          >
            Hello User, Ask me Anything
          </h1>

          {Loader && (
            <div className="flex justify-center mb-5">
              <svg className="animate-spin h-10 w-10 text-purple-600" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
            </div>
          )}

          <div ref={scrollToAns} className="shadow-lg overflow-y-auto h-[60vh] px-6 mb-5 dark:text-zinc-300 text-zinc-800">
            <ul>
              {result.map((item, index) => (
                <div key={index + Math.random()} className={item.type === 'q' ? 'flex justify-end' : ''}>
                  {item.type === 'q' ? (
                    <li className='text-right p-1 border-8 dark:bg-zinc-700 dark:border-zinc-700 bg-gray-300 border-gray-300 rounded-tl-4xl mr-20 rounded-br-4xl rounded-bl-4xl w-fit'>
                      <Answer ans={item.text} totalResult={1} index={index} type={item.type} />

                      {item.file && (
                        <div className="mt-2 text-left">
                          {item.file.type.startsWith('image/') ? (
                            <img
                              src={URL.createObjectURL(item.file)}
                              alt="attached"
                              className="max-h-48 rounded-md mt-2"
                            />
                          ) : (
                            <a
                              href={URL.createObjectURL(item.file)}
                              download={item.file.name}
                              className="underline text-sm text-blue-500 hover:text-blue-700"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              📎 {item.file.name}
                            </a>
                          )}
                        </div>
                      )}
                    </li>
                  ) : (
                    item.text.map((ansItem, ansIndex) => (
                      <li key={`ans-${index}-${ansIndex}`} className='text-left p-1 mb-2 mr-12'>
                        <Answer ans={ansItem} totalResult={item.text.length} type={item.type} index={ansIndex} />
                      </li>
                    ))
                  )}
                </div>
              ))}
            </ul>
          </div>


          {uploadedFile && (
            <div className="md:w-1/2 mx-auto mt-4 p-2 rounded bg-white dark:bg-zinc-700 border border-gray-300 dark:border-zinc-600 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                {uploadedFile.type.startsWith('image/') ? (
                  <img
                    src={URL.createObjectURL(uploadedFile)}
                    alt="Preview"
                    className="w-16 h-16 rounded object-cover"
                  />
                ) : (
                  <span className="text-sm font-semibold text-blue-600">📎 {uploadedFile.name}</span>
                )}
              </div>
              <button
                onClick={() => setUploadedFile(null)}
                className="text-red-500 hover:text-red-700 font-bold text-xl"
                title="Remove"
              >
                ✖
              </button>
            </div>
          )}


          <div className='dark:bg-zinc-800 bg-gray-300 p-1 font-semibold md:w-1/2 dark:text-white text-zinc-800 m-auto rounded-4xl border mt-4 dark:border-zinc-600 border-gray-400 flex h-16 gap-2 items-center'>
            <label className="cursor-pointer px-3 text-xl hover:text-purple-600 transition">
              <HiPaperClip size={24} />
              <input
                type="file"
                onChange={(e) => setUploadedFile(e.target.files[0])}
                className="hidden"
              />
            </label>

            <input
              type='text'
              value={question}
              onKeyDown={isEnter}
              onChange={(event) => setQuestion(event.target.value)}
              className='w-full h-full outline-none p-3 bg-transparent'
              placeholder='Ask me anything'
            />

            <button
              className='bg-purple-600 hover:bg-purple-700 text-white rounded-3xl h-full px-4 transition'
              onClick={askQuestion}
            >
              Ask
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;

