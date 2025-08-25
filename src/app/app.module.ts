import { APP_INITIALIZER, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { AppComponent } from './app.component';
import { ReactiveFormsModule } from '@angular/forms'

import { KeycloakService, KeycloakAngularModule } from 'keycloak-angular';

import { TopBarComponent } from './top-bar/top-bar.component';
import { VerificationComponent } from './verification/verification.component';

function initializeKeycloak(keycloak: KeycloakService) {
  return () =>
    keycloak.init({
      config: {
        url: 'https://one-keycloak-main.onrender.com',
        realm: 'BlockchainMFA',
        clientId: 'BlockchainMFA-Verification'
      },
      initOptions: {
        //onLoad: 'check-sso',
        //silentCheckSsoRedirectUri: window.location.origin + '../assets/silent-check-sso.html',
		checkLoginIframe: false
      }
    });
}


@NgModule({
  declarations: [
    AppComponent,
    TopBarComponent,
    VerificationComponent,
  ],
  imports: [
    KeycloakAngularModule,
    BrowserModule,
    RouterModule.forRoot([
      { path: '', component: VerificationComponent},
    ]),
    ReactiveFormsModule
  ],
  providers: [{
    provide: APP_INITIALIZER,
    useFactory: initializeKeycloak,
    multi: true,
    deps: [KeycloakService]
  }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
