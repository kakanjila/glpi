import { apiClient, buildHeaders } from './config';

export async function initSession() {
  var res = await apiClient.get('/initSession', {
    headers: buildHeaders(),
  });
  if (res.status < 200 || res.status >= 300) throw new Error('initSession failed: ' + res.status);
  var data = res.data || {};
  return data.session_token;
}

export async function killSession(sessionToken) {
  await apiClient.get('/killSession', {
    headers: buildHeaders(sessionToken),
  });
}
