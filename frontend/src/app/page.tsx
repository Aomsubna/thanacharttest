"use client";
import {
  Autocomplete,
  Box,
  Button,
  Card,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  TextField,
  Typography,
} from "@mui/material";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { getProducts, Product, checkOut } from "../../services/postService";
import { Add, Remove } from "@mui/icons-material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import { get } from "http";
import { motion } from "framer-motion";

export interface SelectedProduct {
  product: Product;
  quantity: number;
}

export default function Home() {
  const [open, setOpen] = useState(false);
  const [totalPrice, setTotalPrice] = useState("");
  const [product, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProducts, setSelectedProducts] = useState<SelectedProduct[]>(
    []
  );

  const handleAddProduct = (_: any, product: Product | null) => {
    if (!product) return;

    const existing = selectedProducts.find(
      (p) => p.product.productId === product.productId
    );
    if (existing) {
      setSelectedProducts((prev) =>
        prev.map((p) =>
          p.product.productId === product.productId
            ? { ...p, quantity: p.quantity + 1 }
            : p
        )
      );
    } else {
      setSelectedProducts((prev) => [...prev, { product, quantity: 1 }]);
    }
  };

  const increaseQty = (productId: string) => {
    setSelectedProducts((prev) =>
      prev.map((p) =>
        p.product.productId === productId
          ? { ...p, quantity: p.quantity + 1 }
          : p
      )
    );
  };

  const decreaseQty = (productId: string) => {
    setSelectedProducts((prev) =>
      prev
        .map((p) =>
          p.product.productId === productId
            ? { ...p, quantity: p.quantity - 1 }
            : p
        )
        .filter((p) => p.quantity > 0)
    );
  };

  const handleCheckOut = async () => {
    setTotalPrice(await checkOut(selectedProducts));
    setOpen(true);
    await getProducts()
      .then(setProducts)
      .catch((err) => console.error("โหลดโพสต์ไม่สำเร็จ:", err.message))
      .finally(() => setLoading(false));
    setSelectedProducts([]);
  };

  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch((err) => console.error("โหลดโพสต์ไม่สำเร็จ:", err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    // <div className="flex min-h-screen p-10">
    <div className="flex flex-col lg:flex-row min-h-screen p-4 lg:p-10 gap-4">
      {/* <div className="w-2/5 p-4"> */}
      <div className="w-full lg:w-2/5 p-0 lg:p-4">
        <Card
          sx={{
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              mt: 3,
              gap: 2,
            }}
          >
            <Typography variant="h3">Shopping Cart</Typography>
            <Button
              variant="contained"
              size="small"
              onClick={() => {
                setSelectedProducts([]);
              }}
            >
              Clear All
            </Button>
          </Box>

          {/* <Autocomplete
            disablePortal
            options={product.filter((item) =>
              selectedProducts.every((st) => st.product.name !== item.name)
            )}
            getOptionLabel={(option) => option.name}
            value={null}
            inputValue={inputValue}
            onInputChange={(_, newInputValue) => setInputValue(newInputValue)}
            onChange={(e, v) => {
              handleAddProduct(e, v);
              setInputValue("");
              const input = e?.target as HTMLInputElement;
              input?.blur();
              inputRef.current?.blur();
            }}
            sx={{ width: "70%", mt: 5 }}
            renderInput={(params) => (
              <TextField {...params} inputRef={inputRef} label="Products" />
            )}
          /> */}
          <Box mt={2} width={"70%"}>
            {selectedProducts.map(({ product, quantity }) => (
              <Box
                key={product.productId}
                display="flex"
                alignItems="center"
                justifyContent="space-between"
                px={2}
                py={1}
                mb={2}
              >
                <Typography>{product.productNameEn}</Typography>
                <Box display="flex" alignItems="center" gap={1}>
                  {/* <TextField
                    key={product.productId}
                    label="Unit Price (Bath)"
                    value={product.pricePerUnit.toLocaleString()}
                    InputProps={{
                      readOnly: true,
                    }}
                    size="small"
                  /> */}
                  <IconButton
                    onClick={() => decreaseQty(product.productId)}
                    color="error"
                  >
                    <RemoveIcon />
                  </IconButton>
                  <Typography>{quantity}</Typography>
                  <IconButton
                    onClick={() => increaseQty(product.productId)}
                    disabled={selectedProducts.some(
                      (p) =>
                        p.product.productId === product.productId &&
                        p.quantity == product.quantity
                    )}
                    color="primary"
                  >
                    <AddIcon />
                  </IconButton>
                </Box>
              </Box>
            ))}
          </Box>
        </Card>
      </div>
      {/* <div className="w-3/5 p-4 flex flex-col gap-4"> */}
      <div className="w-full lg:w-3/5 p-0 lg:p-4 flex flex-col gap-4">
        <Card
          sx={{
            height: "80%",
            // display: "flex",
            // justifyContent: "center",
            width: "100%",
            padding: 2,
            gap: 2,
            overflowY: "auto",
          }}
          className="pb-4 pt-4 lg:pb-0 lg:pt-0"
        >
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 2,
            }}
          >
            {product.map((item, index) => (
              <motion.div
                key={item.productId}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                // whileHover={{ scale: 1.05 }}
                className="bg-white shadow-md rounded-2xl p-4 flex flex-col items-center cursor-pointer"
              >
                <div key={item.productId}>
                  <div className="w-full h-32 bg-gray-200 rounded-xl mb-3 overflow-hidden">
                    <img
                      src={`${process.env.NEXT_PUBLIC_API_URL}${item.imageUrl}`}
                      alt={item.productId}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="w-full font-sans">
                    <Typography sx={{ color: "black" }}>
                      ฿ {item.pricePerUnit.toLocaleString()}
                    </Typography>
                    <Typography>Quantity : {item.quantity}</Typography>
                    <Typography sx={{ color: "black" }}>
                      {item.productNameEn}
                    </Typography>

                    <Button
                      variant="contained"
                      onClick={() => handleAddProduct(null, item)}
                      disabled={
                        selectedProducts.some(
                          (p) => p.product.productId === item.productId
                        ) || item.quantity === 0
                      }
                    >
                      Add Item
                    </Button>
                    {/* <Typography sx={{ color: "black" }}>
                  {lang == "TH" ? item.nameTh : item.nameEn}
                </Typography> */}
                  </div>
                </div>
              </motion.div>
            ))}
          </Box>
        </Card>
        <Card
          sx={{
            height: "20%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 2,
          }}
          className="pb-4 pt-4 lg:pb-0 lg:pt-0"
        >
          <div className="flex justify-between w-[90%] gap-2">
            <TextField
              key={selectedProducts.reduce(
                (sum, item) => sum + item.product.pricePerUnit * item.quantity,
                0
              )}
              label="Total Price (Bath)"
              value={
                selectedProducts.reduce(
                  (sum, item) =>
                    sum + item.product.pricePerUnit * item.quantity,
                  0
                ) == 0
                  ? ""
                  : new Intl.NumberFormat("th-TH", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    }).format(
                      selectedProducts.reduce(
                        (sum, item) =>
                          sum + item.product.pricePerUnit * item.quantity,
                        0
                      )
                    )
              }
              InputProps={{
                readOnly: true,
              }}
              variant="outlined"
              sx={{ width: "30%" }}
            />
            <Button variant="contained" onClick={handleCheckOut}>
              Check Out
            </Button>
          </div>
        </Card>
      </div>

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle align="center">Total Price</DialogTitle>

        <DialogContent>
          <Box
            display="flex"
            flexDirection="column"
            alignItems="center"
            gap={2}
            mt={1}
          >
            {/* <Typography variant="body1">💰 Total</Typography> */}

            <Typography variant="h4" color="success.main" fontWeight="bold">
              {totalPrice} bath
            </Typography>
          </Box>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setOpen(false)} fullWidth variant="outlined">
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
