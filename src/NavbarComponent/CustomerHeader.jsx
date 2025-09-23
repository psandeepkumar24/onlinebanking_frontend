import { Link, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";

const CustomerHeader = () => {
  const navigate = useNavigate();
  const customer = JSON.parse(sessionStorage.getItem("active-customer") || "{}");

  const userLogout = () => {
    toast.success("Logged out!!!", {
      position: "top-center",
      autoClose: 2000,
    });
    sessionStorage.removeItem("active-customer");
    sessionStorage.removeItem("customer-jwtToken");

    setTimeout(() => navigate("/home"), 1000);
    window.location.reload();
  };

  const viewBankAccount = () => {
    if (customer.isAccountLinked === "Yes") {
      navigate("/customer/bank/account/detail", { state: customer });
    } else {
      toast.error("Bank Account Not Linked, Contact Bank Administrator!!!!", {
        position: "top-center",
        autoClose: 1000,
      });
    }
  };

  const moneyTransfer = () => {
    if (customer.isAccountLinked === "Yes") {
      navigate("/customer/account/transfer");
    } else {
      toast.error("Bank Account Not Linked, Contact Bank Administrator!!!!", {
        position: "top-center",
        autoClose: 1000,
      });
    }
  };

  const handleTransactionHistoryClick = () => {
    navigate("/customer/bank/account/statement", { state: customer });
  };

  return (
    <ul className="navbar-nav ms-auto mb-2 mb-lg-0 me-5">
      <li className="nav-item">
        <div className="nav-link active" onClick={moneyTransfer}>
          <b className="text-color">Money Transfer</b>
        </div>
      </li>
      <li className="nav-item">
        <div className="nav-link active" onClick={viewBankAccount}>
          <b className="text-color">Bank Account</b>
        </div>
      </li>
      <li className="nav-item">
        <div className="nav-link active" onClick={handleTransactionHistoryClick}>
          <b className="text-color">Transaction History</b>
        </div>
      </li>
      <li className="nav-item">
        <Link className="nav-link active" onClick={userLogout}>
          <b className="text-color">Logout</b>
        </Link>
      </li>
      <ToastContainer />
    </ul>
  );
};

export default CustomerHeader;
