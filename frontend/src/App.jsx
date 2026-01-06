import { useEffect } from "react";
import { ApolloClient, HttpLink, InMemoryCache, gql } from "@apollo/client";
import { ApolloProvider } from "@apollo/client/react";

function App() {
  const client = new ApolloClient({
    link: new HttpLink({ uri: "http://localhost:3000/cars" }),
    cache: new InMemoryCache(),
  });

  useEffect(() => {
    client
      .query({
        query: gql`
          query {
            getAllCars {
              id
              name
              color
            }
          }
        `,
// mutation CreateCar {
// createCar(name: "Honda", color: "Red") {
//         name
//         color
//   }
// }
      })
      .then((result) => console.log(result.data))
      .catch(console.error);
  }, []);

  return <>hi</>;
}

export default App;
