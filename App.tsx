import { StatusBar } from "expo-status-bar";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import data from "./data.json";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { useState } from "react";

export interface ItemProp {
  id: number;
  name: string;
  price: number;
}
export interface CartItemProp {
  item: ItemProp;
  qty: number;
}
export default function App() {
  const [cartList, setCartList] = useState<CartItemProp[]>([]);
  const addToCart = (item: ItemProp) => {
    const foundedIndex = cartList.findIndex((val) => val.item.id === item.id);
    var copyItem: CartItemProp;
    var copyCartList = [...cartList];
    if (foundedIndex !== -1) {
      copyItem = {
        item: item,
        qty: copyCartList[foundedIndex].qty + 1,
      };
      copyCartList[foundedIndex] = {
        ...copyItem,
      };
    } else {
      copyCartList.push({
        item: item,
        qty: 1,
      });
    }
    setCartList([...copyCartList]);
  };
  const removeFromCart = (item: ItemProp) => {
    const foundedIndex = cartList.findIndex((val) => val.item.id === item.id);
    var copyItem: CartItemProp;
    var copyCartList = [...cartList];
    if (foundedIndex !== -1) {
      if (copyCartList[foundedIndex].qty === 1) {
        copyCartList = copyCartList.filter((val) => val.item.id !== item.id);
      } else {
        copyItem = {
          item: item,
          qty: copyCartList[foundedIndex].qty - 1,
        };
        copyCartList[foundedIndex] = {
          ...copyItem,
        };
      }
    }
    setCartList([...copyCartList]);
  };
  const onPressCheckout = () => {};
  const RenderListFooter = () => {
    const totalPrice = cartList.reduce((t, a) => {
      return (t += a.item.price * a.qty);
    }, 0);
    const tax = (totalPrice * 10) / 100;
    return (
      <View style={[styles.listItem, { height: "20%" }]}>
        <View style={styles.listInnerContainer}>
          <Text style={styles.nameStyle}>SubTotal</Text>
          <Text style={styles.priceStyle}>${totalPrice}</Text>
          <Text style={styles.nameStyle}>Tax</Text>
          <Text style={styles.priceStyle}>${tax}</Text>
          <Text style={styles.nameStyle}>Grand Total</Text>
          <Text style={styles.priceStyle}>${totalPrice + tax}</Text>
        </View>

        <Pressable style={styles.cartButton} onPress={onPressCheckout}>
          <Text style={styles.cartText}>{"Checkout"}</Text>
        </Pressable>
      </View>
    );
  };
  const renderItemView = ({
    item,
    index,
  }: {
    item: ItemProp;
    index: number;
  }) => {
    const filteredList = cartList.filter((val) => val.item.id === item.id);
    var qty = 0;
    if (filteredList?.length > 0) {
      qty = filteredList[0].qty;
    }
    return (
      <View key={`${item.id}-${index}`} style={styles.listItem}>
        <View style={styles.listInnerContainer}>
          <Text style={styles.nameStyle}>{item.name}</Text>
          <Text style={styles.priceStyle}>${item.price}</Text>
        </View>
        {qty === 0 ? (
          <Pressable style={styles.cartButton} onPress={() => addToCart(item)}>
            <Text style={styles.cartText}>{"Add to Cart"}</Text>
          </Pressable>
        ) : (
          <View style={styles.cartButton}>
            <Pressable onPress={() => removeFromCart(item)}>
              <Text style={styles.cartText}>-</Text>
            </Pressable>
            <Text style={styles.cartText}>{qty}</Text>
            <Pressable onPress={() => addToCart(item)}>
              <Text style={styles.cartText}>+</Text>
            </Pressable>
          </View>
        )}
      </View>
    );
  };
  return (
    <View style={styles.container}>
      <SafeAreaProvider>
        <SafeAreaView style={styles.container}>
          <StatusBar style="auto" />
          <FlatList
            data={data}
            renderItem={renderItemView}
            keyExtractor={(item, index) => `${item.id}-${index}`}
            style={styles.container}
          />
          {cartList?.length > 0 ? <RenderListFooter /> : null}
        </SafeAreaView>
      </SafeAreaProvider>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  listItem: {
    width: "90%",
    height: 70,
    alignSelf: "center",
    backgroundColor: "pink",
    marginTop: 20,
    borderRadius: 8,
    paddingHorizontal: 20,
    flexDirection: "row",
  },
  listInnerContainer: {
    justifyContent: "space-evenly",
    flex: 1,
  },
  nameStyle: {
    fontSize: 14,
    fontWeight: "500",
    color: "black",
    lineHeight: 20,
  },
  priceStyle: {
    fontSize: 12,
    fontWeight: "400",
    color: "black",
    lineHeight: 18,
  },
  cartButton: {
    alignSelf: "center",
    backgroundColor: "#f87789",
    height: 30,
    width: "30%",
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "space-evenly",
    flexDirection: "row",
  },
  cartText: {
    color: "white",
  },
});
