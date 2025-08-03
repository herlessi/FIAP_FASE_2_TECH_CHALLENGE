import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 2000, // número de usuários virtuais simultâneos
  duration: '60s', // duração total do teste
};

export default function () {
  // const res = http.post('http://localhost:31200/auth/anonymouslogin',{headers:{accept: "application/json"}});
  const res = http.get('http://localhost:31200/health',{headers:{accept: "application/json"}});
  check(res, {
    'status é 200': (r) => r.status === 200,
  });
  sleep(1); // espera 1s entre as requisições
}