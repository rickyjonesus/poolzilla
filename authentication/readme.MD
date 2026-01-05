docker > hydra create client --endpoint http: //127.0.0.1:4445 --format json --grant-type client_credentials


  hydra perform client-credentials \
  --endpoint http://127.0.0.1:4444/ \
  --client-id "$client_id" \
  --client-secret "$client_secret"


  hydra perform client-credentials --endpoint http://127.0.0.1:4444 --client-id "4029fe5a-d72b-40d2-ba1f-22afcf16529e"  --client-secret "XdRVxGZID6wd_QCL15kZXFPuKN"