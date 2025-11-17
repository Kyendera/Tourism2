//import React from 'react';
import { Redirect, Route } from 'react-router-dom';
import { IonApp,IonRouterOutlet, setupIonicReact, IonTabs, IonTabBar, IonTabButton, IonIcon,  IonLabel } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';

import { home, map, person, globe } from 'ionicons/icons';
/* Core CSS required for Ionic components to work properly */
import '@ionic/react/css/core.css';

/* Basic CSS for apps built with Ionic */
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';

/* Optional CSS utils that can be commented out */
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

/**
 * Ionic Dark Mode
 * -----------------------------------------------------
 * For more info, please see:
 * https://ionicframework.com/docs/theming/dark-mode
 */

/* import '@ionic/react/css/palettes/dark.always.css'; */
/* import '@ionic/react/css/palettes/dark.class.css'; */
import '@ionic/react/css/palettes/dark.system.css';

/* Theme variables */
import './theme/variables.css';


import Home from './pages/Home';
import Destinations from './pages/Destinations';
import MapView from './pages/MapView';
import Profile from './pages/Profile';
import Login from './pages/Login';
import Register from './pages/Register';
import About from './pages/About';
import date from './pages/date';
import murchison from './pages/murchison';
import bwindi from './pages/bwindi';
import elizabeth from './pages/elizabeth';
import kidepo from './pages/kidepo';
import plan from './pages/plan';
import settings from './pages/settings';
import booking from './pages/booking';

import '@ionic/react/css/core.css';

setupIonicReact();

const App: React.FC = () => (
  <IonApp>
    <IonReactRouter>
      <IonTabs>
        <IonRouterOutlet>
          <Route exact path="/">
            <Login />
          </Route>
          <Route path="/home" component={Home} exact />
          <Route path="/about" component={About} exact />
          <Route path="/destinations" component={Destinations} exact />
          <Route path="/date" component={date} exact />
          <Route path="/map" component={MapView} exact />
          <Route path="/profile" component={Profile} exact />
          <Route path="/murchison" component={murchison} exact />
          <Route path="/bwindi" component={bwindi} exact />
          <Route path="/elizabeth" component={elizabeth} exact />
          <Route path="/kidepo" component={kidepo} exact />
          <Route path="/plan" component={plan} exact />
          <Route path="/settings" component={settings} exact />          
          <Route path="/booking" component={booking} exact />
      
          {/* <Route path="/login" component={Login} exact /> */}
          <Route path="/register" component={Register} exact />
          {/* <Redirect exact from="/" to="/" /> */}
        </IonRouterOutlet>

        <IonTabBar slot="bottom">
          <IonTabButton tab="home" href="/home">
            <IonIcon icon={home} />
            <IonLabel>Home</IonLabel>
          </IonTabButton>

          <IonTabButton tab="destinations" href="/destinations">
            <IonIcon icon={globe} />
            <IonLabel>Destinations</IonLabel>
          </IonTabButton>

          <IonTabButton tab="map" href="/map">
            <IonIcon icon={map} />
            <IonLabel>Map</IonLabel>
          </IonTabButton>

          <IonTabButton tab="profile" href="/profile">
            <IonIcon icon={person} />
            <IonLabel>Profile</IonLabel>
          </IonTabButton>
        </IonTabBar>
      </IonTabs>
    </IonReactRouter>
  </IonApp>
);

export default App;
