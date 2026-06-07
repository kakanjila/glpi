import { apiClient, buildHeaders } from './config';

function normalizeCreatedId(row) {
  if (!row || row.id === false || row.id === null || row.id === undefined) return null;
  return Number(row.id);
}

export async function createTicket(sessionToken, payload) {
  var res = await apiClient.post('/Ticket', {
    input: [payload],
  }, {
    headers: buildHeaders(sessionToken),
  });

  if (res.status === 400) {
    throw new Error('createTicket failed: ' + JSON.stringify(res.data || {}));
  }

  var data = res.data || [];
  var first = Array.isArray(data) ? data[0] : data;
  var createdId = normalizeCreatedId(first);

  if (!createdId) {
    throw new Error('createTicket failed: invalid response ' + JSON.stringify(data));
  }

  return {
    id: createdId,
    raw: data,
  };
}

export async function linkTicketItems(sessionToken, ticketId, items) {
  if (!items || !items.length) return [];

  var input = items.map(function (item) {
    return {
      tickets_id: ticketId,
      itemtype: item.itemtype,
      items_id: item.id,
    };
  });

  var res = await apiClient.post('/Item_Ticket', {
    input: input,
  }, {
    headers: buildHeaders(sessionToken),
  });

  if (res.status === 404) {
    res = await apiClient.post('/Ticket_Item', {
      input: input,
    }, {
      headers: buildHeaders(sessionToken),
    });
  }

  if (res.status === 400 || res.status === 404) {
    throw new Error('linkTicketItems failed: ' + JSON.stringify(res.data || {}));
  }

  return res.data || [];
}
