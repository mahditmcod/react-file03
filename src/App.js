import { useState } from "react";

const initialFriends = [
  {
    id: 118836,
    name: "Clark",
    image: "https://i.pravatar.cc/48?u=118836",
    balance: -7,
  },
  {
    id: 933372,
    name: "Sarah",
    image: "https://i.pravatar.cc/48?u=933372",
    balance: 20,
  },
  {
    id: 499476,
    name: "Anthony",
    image: "https://i.pravatar.cc/48?u=499476",
    balance: 0,
  },
];

export default function App() {
  const [showaddfrind, setshowaddfrind] = useState(false); /////برای غیب کرد باتن
  const [addnewfrind, setaddnewdrind] = useState(initialFriends); ////برای نمایش لیست افارد
  const [SelectedFrind, setselectfrind] = useState(null); ///برای عوض کردن رنگ ...

  function hndleAddFrien({ friend }) {
    setaddnewdrind((addnewfrind) => [...addnewfrind, friend]); //// میاد در ارایه فعلی ادامه ش میاد ارایه جدید میشازه
  }
  // function Handleaddfrind({ addnewfrind }) { /////
  //   setshowaddfrind();
  // }

  function Handshowaddfrind() {
    setshowaddfrind((show) => !show);
  }

  function handeleselect(Item) {
    // setselectfrind(Item); /////اگر این شناسه  برابر با  نطغه دوست بود  پس دوستی منتثل کن
    setselectfrind((cur) => (cur?.id === Item.id ? null : Item));
    ///// این فرند دوست فعلی ما است  که باید ان عبور دهیم   اگر این بود صفحه را  غیب کن
  }

  function handelsplitebill(value) {
    setaddnewdrind((friends) =>
      friends.map((friend) =>
        friend.id === SelectedFrind.id
          ? {
              ...friend,
              balance: friend.balance + value,
            }
          : friend,
      ),
    );

    setselectfrind(null);
  }

  return (
    <div className="app">
      <div className="sidebar">
        <FrindList
          addnewfrind={addnewfrind}
          SelectedFrind={SelectedFrind}
          onSelection={handeleselect}
        />
        {showaddfrind && <FormAddFrind onAddFriend={hndleAddFrien} />}
        <button onClick={Handshowaddfrind} className="button">
          {showaddfrind ? "close" : "add frind "} add frind{" "}
        </button>
      </div>
      {SelectedFrind && (
        <Formsplitebille
          SelectedFrind={SelectedFrind}
          onsplitebill={handelsplitebill}
        />
      )}
    </div>
  );
}

function FrindList({ addnewfrind, onSelection, SelectedFrind }) {
  // const frind = initialFriends;

  return (
    <ui>
      {addnewfrind.map((frinder) => (
        <Insertfrind
          Item={frinder}
          key={frinder.id}
          onSelection={onSelection}
          SelectedFrind={SelectedFrind}
        />
      ))}
    </ui>
  );
}

function Insertfrind({ Item, onSelection, SelectedFrind }) {
  const isSelected = SelectedFrind?.id === Item.id; /////این شناسه را این ایدی جور میکنی بهد اگر سلکت بود رنگ عوض میشه
  // const [payment, setpayment] = useState(null);
  // let balance = initialFriends;
  return (
    <li className={isSelected ? "selected" : ""}>
      {/* {addnewfrind}
      {onAddFriend} */}
      {/* <span>{handeleaddselect}</span> */}
      <img src={Item.image} alt={Item.name}></img>
      <h3> {Item.name}</h3>
      {Item.balance < 0 && (
        <p className="red">
          yue own {Item.name}
          {Item.balance}{" "}
        </p>
      )}
      {Item.balance > 0 && (
        <p className="green">
          ovess yue {Item.name}
          {Item.balance}{" "}
        </p>
      )}
      {Item.balance < 0 && (
        <p>
          are even {Item.name}
          {Item.balance}{" "}
        </p>
      )}
      {/* <Button>select</Button> */}
      <button onClick={() => onSelection(Item)}>
        select
        {isSelected ? "close" : "slect"}
      </button>
    </li>
  );
  // function Button({ children }) {
  //   return <button className="button">{children}</button>;
  // }
  // <div>
  //   <li>
  //     {Item.id},{Item.name},{Item.balance}
  //   </li>
  // </div>
}
function FormAddFrind({ onAddFriend }) {
  const [name, setname] = useState("");
  const [image, setimage] = useState("https://i.pravatar.cc/48?u=933372");
  // console.log(newinitialFriends);
  function showcheeng(e) {
    e.preventDefault();
    if (!name || !image) return;
    const id = crypto.randomUUID();
    const newinitialFriends = {
      id,
      name,
      image: `${image}?=${id}`,
      balance: 0,
    };
    // {
    //   id: 933372,
    //   name: "Sarah",
    //   image: "https://i.pravatar.cc/48?u=933372",
    //   balance: 20,
    // },
    // {
    //   id: 499476,
    //   name: "Anthony",
    //   image: "https://i.pravatar.cc/48?u=499476",
    //   balance: 0,
    // },

    // onAddFriend(newinitialFriends);
    onAddFriend({ friend: newinitialFriends });
    // handleSubmit(newinitialFriends);
    setname("");
    setimage("https://i.pravatar.cc/48?u=933372");
  }
  return (
    <form onSubmit={showcheeng}>
      <label>frind name </label>
      <input
        value={name}
        onChange={(e) => setname(e.target.value)}
        type="text"
      />
      <label>img url</label>
      <input
        type="text"
        value={image}
        onChange={(e) => setimage(e.target.value)}
      />
      <button className="button">add</button>
    </form>
  );
}

function Formsplitebille({ SelectedFrind, onsplitebill }) {
  const [bill, setbill] = useState("");
  const [paybaduser, setpaybaduser] = useState("");
  const billpaybaduserdrind = bill ? bill - paybaduser : "";
  const [whosuspaying, setwhosuspaying] = useState("user");
  function handleSubmit(e) {
    e.preventDefault();
    if (!bill || !paybaduser) return;
    // onsplitebill(whosuspaying === "user" ? billpaybaduserdrind : -whosuspaying);
    onsplitebill(whosuspaying ? billpaybaduserdrind : -paybaduser);
  }
  return (
    <form className="form-split-bill" onSubmit={handleSubmit}>
      <h2>split bill with {SelectedFrind.name}</h2>
      <label>bill value </label>
      <input
        type="text"
        value={bill}
        onChange={(e) => setbill(Number(e.target.value))}
      />
      <label>yure xpansave {SelectedFrind.name}</label>
      <input
        type="text"
        value={paybaduser}
        onChange={(e) =>
          setpaybaduser(
            Number(e.target.value) > bill ? paybaduser : Number(e.target.value), /////نمیا د بگه برای اینکه عدد  بیشتر نباشه می گیم اگر اسکناس بیشتر بود بیاد بازنشانی کند اگه نبود بیاد همان عدد برگرداند
          )
        }
      />

      <label>x s xpansave</label>
      <input type="text" value={billpaybaduserdrind} />
      <select
        value={whosuspaying}
        onChange={(e) => setwhosuspaying(e.target.value)}
      >
        <option value={"user"}>yue </option>
        <option value={"frind"}>frind {SelectedFrind.name}</option>
      </select>
      <button className="button">add</button>
    </form>
  );
}
