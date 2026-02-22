function Card() {
  return (
    <div className="box-content flex items-center justify-center min-h-screen">
      <div className="flex flex-col bg-sky-200 max-w-7xl w-full p-10 rounded-3xl">
        <h1 className="text-5xl tracking-tight mb-10 text-center">SUBSCRIBE</h1>
        <p className="text-2xl mb-10 text-center">
          Sign up with your email address to receive news and updates
        </p>
        <form className="flex flex-col items-center">
          <div className="flex flex-row">
            <input className="bg-white max-w-md m-5 p-2 rounded-md" type="text" placeholder="First name" />
            <input className="bg-white max-w-md m-5 p-2 rounded-md" type="text" placeholder="Last name" />
            <input className="bg-white max-w-md m-5 p-2 rounded-md" type="email" placeholder="Email" />
          </div>
          <button className="bg-orange-400 text-white px-36 m-5 p-2 rounded-md">Subscribe</button>
        </form>
      </div>
    </div>
  );
}

export default Card;
