import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { Layout } from "./components/Layout";

import { Splash } from "./pages/Splash";
import { Onboarding } from "./pages/Onboarding";
import { Login } from "./pages/Login";
import { Signup } from "./pages/Signup";
import { Phone } from "./pages/Phone";
import { Verify } from "./pages/Verify";
import { Location } from "./pages/Location";
import { Home } from "./pages/Home";
import { Explore } from "./pages/Explore";
import { Category } from "./pages/Category";
import { ProductDetail } from "./pages/ProductDetail";
import { Search } from "./pages/Search";
import { Cart } from "./pages/Cart";
import { Checkout } from "./pages/Checkout";
import { Favorites } from "./pages/Favorites";
import { OrderSuccess } from "./pages/OrderSuccess";
import { OrderFailed } from "./pages/OrderFailed";
import NotFound from "./pages/not-found";

const queryClient = new QueryClient();

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/splash" component={Splash} />
        <Route path="/onboarding" component={Onboarding} />
        <Route path="/login" component={Login} />
        <Route path="/signup" component={Signup} />
        <Route path="/phone" component={Phone} />
        <Route path="/verify" component={Verify} />
        <Route path="/location" component={Location} />

        <Route path="/" component={Home} />
        <Route path="/explore" component={Explore} />
        <Route path="/category/:id" component={Category} />
        <Route path="/product/:id" component={ProductDetail} />
        <Route path="/search" component={Search} />
        <Route path="/cart" component={Cart} />
        <Route path="/checkout" component={Checkout} />
        <Route path="/favorites" component={Favorites} />

        <Route path="/order-success" component={OrderSuccess} />
        <Route path="/order-failed" component={OrderFailed} />

        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <WouterRouter>
        <Router />
      </WouterRouter>
    </QueryClientProvider>
  );
}

export default App;
