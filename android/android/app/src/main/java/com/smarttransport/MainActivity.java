package com.smarttransport;

import com.facebook.react.ReactActivity;
import com.facebook.react.ReactActivityDelegate;
import com.facebook.react.ReactRootView;

public class MainActivity extends ReactActivity {

  @Override
  protected String getMainComponentName() {
    return "SmartTransport";
  }

  @Override
  protected ReactActivityDelegate createReactActivityDelegate() {
    return new ReactActivityDelegate(this, getMainComponentName()) {
      @Override
      protected ReactRootView createRootView() {
        ReactRootView reactRootView = new ReactRootView(MainActivity.this);
        return reactRootView;
      }
    };
  }
}