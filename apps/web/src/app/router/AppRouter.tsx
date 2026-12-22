import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import LoginPage from "../../pages/auth/LoginPage";
import RegisterPage from "../../pages/auth/RegisterPage";
import ForgotPasswordPage from "../../pages/auth/ForgotPasswordPage";
import FriendsPage from "../../pages/friends/FriendsPage";
import DirectMessagesPage from "../../pages/messages/DirectMessagesPage";
import AppearanceSettingsPage from "../../pages/settings/AppearanceSettingsPage";
import NotificationSettingsPage from "../../pages/settings/NotificationSettingsPage";
import PrivacySettingsPage from "../../pages/settings/PrivacySettingsPage";
import ProfileSettingsPage from "../../pages/settings/ProfileSettingsPage";
import AccountSettingsPage from "../../pages/settings/AccountSettingsPage";
import NotificationsPage from "../../pages/notifications/NotificationsPage";
import TextChannelPage from "../../pages/channels/TextChannelPage";
import CommunityPage from "../../pages/community/CommunityPage";
import MessageRequestsPage from "../../pages/message-requests/MessageRequestsPage";
import UserProfilePage from "../../pages/profile/UserProfilePage";

import AppLayout from "../../components/layout/AppLayout";
import ProtectedRoute from "./ProtectedRoute";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<Navigate to="/channels/@me" replace />}
        />

        <Route path="/login" element={<LoginPage />} />

        <Route path="/register" element={<RegisterPage />} />

        <Route
          path="/forgot-password"
          element={<ForgotPasswordPage />}
        />

        <Route element={<ProtectedRoute />}>
          <Route element={<AppLayout />}>
            <Route
              path="/channels/@me"
              element={<FriendsPage />}
            />

            <Route
              path="/channels/@me/:conversationId"
              element={<DirectMessagesPage />}
            />

            <Route
              path="/users/:userId"
              element={<UserProfilePage />}
            />

            <Route
              path="/settings/appearance"
              element={<AppearanceSettingsPage />}
            />

            <Route
              path="/settings/notifications"
              element={<NotificationSettingsPage />}
            />

            <Route
              path="/settings/privacy"
              element={<PrivacySettingsPage />}
            />

            <Route
              path="/settings/profile"
              element={<ProfileSettingsPage />}
            />

            <Route
              path="/notifications"
              element={<NotificationsPage />}
            />

            <Route
              path="/settings/account"
              element={<AccountSettingsPage />}
            />

            <Route
              path="/channels/:communityId/:channelId"
              element={<TextChannelPage />}
            />

            <Route
              path="/channels/:communityId"
              element={<CommunityPage />}
            />

            <Route
              path="/message-requests"
              element={<MessageRequestsPage />}
            />
          </Route>
        </Route>

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>
    </BrowserRouter>
  );
}
