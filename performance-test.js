import http from 'k6/http';
import { check } from 'k6';


export const options = {
   scenarios: {
    carga: {
      executor: 'constant-arrival-rate',
      rate: 250, // 250 requisições por segundo
      timeUnit: '1s',
      duration: '30s',
      preAllocatedVUs: 50,
      maxVUs: 200,
    },
  },
  thresholds: {
    http_req_duration: ['p(90)<2000'], // critério do teste
  },
};

export default function () {
  const res = http.get('https://www.blazedemo.com/reserve.php?fromPort=Paris&toPort=London');

  check(res, {
    'status é 200': (r) => r.status === 200,
  });
}